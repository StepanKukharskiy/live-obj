import type { IncomingMessage, ServerResponse } from 'node:http'
import { randomBytes } from 'node:crypto'
import QRCode from 'qrcode'
import { Pairing } from './pairing.ts'

type Room = {
  token: string
  pairing: Pairing
  expires: number
  info?: { qr: string; standaloneQr: string; url: string; standaloneUrl: string }
}

// One private desktop capability and a separate, random sender capability.
// The camera token travels in a fragment, so the initial page request omits it.
export function rooms(local = false) {
  const desktops = new Map<string, Room>()
  const senders = new Map<string, Room>()
  function drop(id: string) {
    const room = desktops.get(id)
    if (room) {
      room.pairing.close()
      senders.delete(room.token)
      desktops.delete(id)
    }
  }
  function sweep() {
    const now = Date.now()
    for (const [id, r] of desktops) if (now > r.expires) drop(id)
  }
  const timer = setInterval(sweep, 30000)
  timer.unref()
  return {
    close() {
      clearInterval(timer)
      for (const id of desktops.keys()) drop(id)
    },
    async handle(req: IncomingMessage, res: ServerResponse, path: string, base: string) {
      res.setHeader('Cache-Control', 'private, no-store')
      res.setHeader('Content-Type', 'application/json')
      const reply = (status: number, body: unknown = {}) => {
        res.writeHead(status).end(JSON.stringify(body))
      }
      const origin = new URL(base).origin
      if (req.method !== 'GET' && req.headers.origin !== origin) return reply(403)
      if (path === '/camera/signal') {
        const token = req.headers['x-spellshape-camera']
        const room = typeof token === 'string' ? senders.get(token) : undefined
        if (!room || room.expires <= Date.now()) return reply(410)
        return room.pairing.signal(req, res)
      }
      if (req.headers['x-spellshape'] !== 'iphone') return reply(403)
      const id = req.headers['x-spellshape-desk']
      if (typeof id !== 'string' || !/^[0-9a-f]{64}$/.test(id)) {
        if (local && path === '/__iphone/' && req.method === 'GET') return reply(200, { status: 'off' })
        return reply(403)
      }
      const action = path.slice('/__iphone/'.length)
      if ((action && req.method !== 'POST') || (!action && req.method !== 'GET')) return reply(405)
      let room = desktops.get(id)
      if (room && room.expires <= Date.now()) {
        drop(id)
        room = undefined
      }
      if (action === 'pair') {
        if (!room) return reply(410)
        return room.pairing.signal(req, res, true)
      }
      if (action === 'stop') {
        drop(id)
        return reply(200, { status: 'off' })
      }
      if (action === 'start' && !room) {
        sweep()
        if (desktops.size >= 128)
          return reply(429, { status: 'error', error: 'All camera slots are in use.' })
        const token = randomBytes(24).toString('base64url')
        room = { token, pairing: new Pairing(), expires: Date.now() + 15 * 60 * 1000 }
        desktops.set(id, room)
        senders.set(token, room)
        const url = base + '/camera#' + token
        const standaloneUrl = base + '?rear=1'
        const code = (s: string) =>
          QRCode.toDataURL(s, { width: 360, margin: 4, errorCorrectionLevel: 'M' })
        try {
          const [qr, standaloneQr] = await Promise.all([code(url), code(standaloneUrl)])
          room.info = { url, qr, standaloneQr, standaloneUrl }
        } catch {
          drop(id)
          return reply(500)
        }
      } else if (action && action !== 'start') return reply(404)
      if (!room) return reply(200, { status: 'off' })
      if (!room.info) return reply(200, { status: 'starting' })
      reply(200, { status: 'ready', ...room.info, expires: room.expires })
    }
  }
}
