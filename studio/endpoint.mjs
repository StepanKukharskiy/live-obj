import { rooms } from './scripts/rooms.ts'
import { phoneOrigin } from './scripts/iphone.ts'

const origin = process.env.STUDIO_ORIGIN || 'https://spellshape.com'
if (new URL(origin).origin !== origin) throw Error('Invalid studio origin')
const base = origin + '/studio'
const service = rooms()
const file = phoneOrigin('/studio')

// Reuse the same bounded signaling and allowlisted file handlers as the
// standalone studio. SvelteKit provides a Web Request rather than a Node socket.
export async function serve(request) {
  const { pathname, search } = new URL(request.url)
  const method = request.method
  // SvelteKit normalizes trailing slashes before dispatch.
  const path = pathname === '/studio/__iphone' ? '/__iphone/' : pathname.slice('/studio'.length)
  if (path === '/author') {
    const { author } = await import('./author.mjs')
    return author(request, origin)
  }
  const req = {
    method,
    url: pathname + search,
    headers: Object.fromEntries(request.headers),
    async *[Symbol.asyncIterator]() {
      if (!request.body) return
      for await (const chunk of request.body) yield chunk
    }
  }
  const headers = new Headers({
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow'
  })
  let status = 200
  let response
  const res = {
    setHeader(name, value) {
      headers.set(name, value)
    },
    writeHead(code, extra = {}) {
      status = code
      for (const [name, value] of Object.entries(extra)) headers.set(name, value)
      return this
    },
    end(body) {
      response = new Response(method === 'HEAD' ? null : body, { status, headers })
    }
  }
  if (path === '/camera/signal' || path.startsWith('/__iphone/')) {
    await service.handle(req, res, path, base)
  } else {
    // The platform can compress these responses after SvelteKit sends them.
    delete req.headers['accept-encoding']
    file(req, res)
  }
  return response ?? new Response(null, { status: 500 })
}
