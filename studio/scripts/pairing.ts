import type { IncomingMessage, ServerResponse } from 'node:http'

type Call = {
  id: string
  offer: string
  answer?: string
  candidates?: string[]
  receiver?: string
  phoneAt: number
  desktopAt: number
}

const validId = (id: unknown): id is string => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)
function videoOnly(sdp: unknown): sdp is string {
  return (
    typeof sdp === 'string' &&
    sdp.startsWith('v=0') &&
    /^m=video /m.test(sdp) &&
    !/^m=(?!video |application )/m.test(sdp) &&
    (sdp.match(/^m=video /gm) ?? []).length === 1
  )
}

// One sender and one authenticated receiver per invitation. Only SDP, never media.
export class Pairing {
  private call?: Call
  private expire?: NodeJS.Timeout
  close() {
    clearTimeout(this.expire)
    this.call = undefined
  }
  private lease() {
    clearTimeout(this.expire)
    const c = this.call
    if (!c) return
    // After the answer, WebRTC owns the phone connection. Release setup data
    // once polling stops. Never require HTTP from a live camera.
    const deadline = c.answer ? c.desktopAt + 30000 : Math.min(c.phoneAt, c.desktopAt) + 30000
    this.expire = setTimeout(() => this.close(), Math.max(0, deadline - Date.now()))
    this.expire.unref()
  }
  async signal(req: IncomingMessage, res: ServerResponse, desktop = false) {
    const reply = (status: number, data = {}) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(data))
    }
    if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json') return reply(400)
    try {
      let size = 0
      const parts: Buffer[] = []
      for await (const part of req) {
        if ((size += part.length) > 32768) return reply(413)
        parts.push(part)
      }
      const { id, action, sdp, receiver } = JSON.parse(Buffer.concat(parts).toString())
      const now = Date.now()
      const c = this.call
      if (desktop) {
        if (!validId(receiver)) return reply(400)
        if (!c) return reply(200, { waiting: true })
        if (c.receiver && receiver !== c.receiver) return reply(409)
        if (action === 'receive') {
          c.receiver = receiver
          c.desktopAt = now
          this.lease()
          return reply(200, { id: c.id, offer: c.answer ? undefined : c.offer })
        }
        if (c.receiver !== receiver || c.id !== id) return reply(410)
        if (action === 'wifi' && c.answer && videoOnly(sdp)) {
          // Send only new host candidates from the same desktop, never another offer.
          c.candidates = sdp
            .split('\r\n')
            .filter((line) => line.startsWith('a=candidate:lan'))
            .slice(0, 12)
          return reply(200)
        }
        if (action === 'answer' && videoOnly(sdp) && (!c.answer || c.answer === sdp)) {
          c.answer = sdp
          this.lease()
          return reply(200)
        }
      } else {
        if (!validId(id)) return reply(400)
        if (action === 'offer') {
          if (!videoOnly(sdp)) return reply(400)
          if (c && c.id !== id) return reply(409)
          if (!c) this.call = { id, offer: sdp, phoneAt: now, desktopAt: now }
          this.lease()
          return reply(200)
        }
        if (!c || c.id !== id) return reply(410)
        if (action === 'poll') {
          c.phoneAt = now
          this.lease()
          return reply(200, { answer: c.answer, candidates: c.candidates, desktop: !!c.receiver })
        }
      }
      if (action === 'end') {
        this.close()
        return reply(200)
      }
      return reply(400)
    } catch {
      if (!res.destroyed) reply(400)
    }
  }
}
