import { Pairing } from './pairing.ts'
import { rooms } from './rooms.ts'
import { readFileSync, readdirSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import type { Plugin, ViteDevServer, PreviewServer } from 'vite'

const types: Record<string, string> = {
  '.zip': 'application/zip',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.json': 'application/json'
}

export function publicFile(file: string) {
  const key = file.replaceAll('\\', '/')
  if (key.split('/').some((part) => !part || part === '..' || part === '.')) return
  if (
    /^(?:Spellshape-Grasshopper\.zip|index\.html|favicon\.svg|spellshape_text_logo\.svg|_app\/(?:version\.json|immutable\/[\w./-]+))$/.test(
      key
    ) &&
    Object.hasOwn(types, extname(key))
  )
    return '/' + key
}
type Progress = 'page' | 'studio' | 'camera'
// The QR serves a tiny camera page. The standalone studio remains available separately.
export function phoneOrigin(
  invite: string,
  signal?: (stage: Progress) => void,
  pairing = new Pairing()
) {
  if (invite !== '/studio' && !/^\/join\/[\w-]+$/.test(invite)) throw Error('Invalid invitation')
  const files = new Map<string, { body: Buffer; compressed?: Buffer; type: string }>()
  const camera = readFileSync(new URL('./camera.html', import.meta.url))
  const build = fileURLToPath(new URL('../build/', import.meta.url))
  files.set(invite + '/pair-codec.js', {
    body: readFileSync(new URL('./pair-codec.js', import.meta.url)),
    type: 'text/javascript; charset=utf-8'
  })
  files.set(invite + '/camera', {
    body: camera,
    compressed: gzipSync(camera),
    type: 'text/html; charset=utf-8'
  })
  for (const file of readdirSync(build, { recursive: true, encoding: 'utf8' })) {
    const key = publicFile(file)
    if (!key) continue
    let body = readFileSync(join(build, file))
    if (key === '/index.html') {
      // The Vite bundle loads the worker, PDF and examples relative to its own URL.
      body = Buffer.from(
        body
          .toString()
          .replaceAll('/_app/', invite + '/_app/')
          .replaceAll('/favicon.svg', invite + '/favicon.svg')
          .replaceAll('/spellshape_text_logo.svg', invite + '/spellshape_text_logo.svg')
      )
    }
    const compressed = /\.(?:css|html|js)$/.test(key) ? gzipSync(body) : undefined
    files.set(invite + (key === '/index.html' ? '' : key), {
      body,
      compressed,
      type: types[extname(key)]
    })
  }
  return (req: IncomingMessage, res: ServerResponse) => {
    const path = req.url?.split('?')[0]
    res.setHeader('Cache-Control', 'private, no-store')
    res.setHeader('Referrer-Policy', 'no-referrer')
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Permissions-Policy', 'camera=(self), microphone=()')
    res.setHeader(
      'Content-Security-Policy',
      "frame-ancestors 'none'; connect-src 'self' blob:" +
        (path === '/studio'
          ? ' http://127.0.0.1:4194 http://127.0.0.1:47831 http://127.0.0.1:47832 http://127.0.0.1:47833'
          : '') +
        "; form-action 'none'; base-uri 'none'"
    )
    if (path === invite + '/camera/signal') {
      void pairing.signal(req, res)
      return
    }
    if (!path || !['GET', 'HEAD'].includes(req.method ?? '')) {
      res.writeHead(404).end()
      return
    }
    const asset = files.get(path)
    if (!asset) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('No active invitation here. Scan the latest Phone QR code on your computer.')
      return
    }
    if (req.method === 'GET') {
      if (path === invite) signal?.('page')
      if (path === invite + '/camera') signal?.('camera')
      if (path.includes('/_app/immutable/workers/')) signal?.('studio')
    }
    let body = asset.body
    if (asset.compressed) {
      res.setHeader('Vary', 'Accept-Encoding')
      if (req.headers['accept-encoding']?.split(',').some((x) => x.trim() === 'gzip')) {
        res.setHeader('Content-Encoding', 'gzip')
        body = asset.compressed
      }
    }
    res.writeHead(200, { 'Content-Type': asset.type, 'Content-Length': body.byteLength })
    res.end(body)
  }
}
export function isLocal(req: IncomingMessage) {
  const host = req.headers.host ?? ''
  const loopback = ['::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress ?? '')
  return (
    loopback &&
    /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) &&
    req.headers['x-spellshape'] === 'iphone' &&
    (req.method === 'GET' ||
      req.headers.origin === 'http://' + host ||
      req.headers.origin === 'https://' + host)
  )
}
export function iphone(): Plugin {
  function attach(vite: ViteDevServer | PreviewServer) {
    const service = rooms(true)
    vite.middlewares.use((req, res, next) => {
      const path = req.url?.split('?')[0] ?? ''
      if (path === '/pair-codec.js') {
        res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' })
        res.end(readFileSync('scripts/pair-codec.js'))
        return
      }
      if (path === '/camera') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
        res.end(readFileSync('scripts/camera.html'))
        return
      }
      if (!path.startsWith('/__iphone/') && path !== '/camera/signal') return next()
      if (path !== '/camera/signal' && !isLocal(req)) {
        res.writeHead(403).end()
        return
      }
      const protocol = 'encrypted' in req.socket ? 'https' : 'http'
      void service.handle(req, res, path, protocol + '://' + req.headers.host)
    })
    vite.httpServer?.once('close', () => service.close())
  }
  return { name: 'spellshape-phone', configureServer: attach, configurePreviewServer: attach }
}
