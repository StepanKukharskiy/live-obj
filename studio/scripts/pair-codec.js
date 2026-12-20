// Browser-only setup messages. The QR fragment carries a fresh key per room.
// Both the direction and the call id are authenticated to bind each message.
const bytes = new TextEncoder()
const encode = (data) => btoa(String.fromCharCode(...data))
const decode = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))

export function createSecret() {
  return encode(crypto.getRandomValues(new Uint8Array(32)))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .slice(0, 43)
}

export function pairingCodec(secret) {
  if (!/^[\w-]{43}$/.test(secret)) throw Error('Scan the latest QR code on your computer.')
  const key = crypto.subtle.importKey(
    'raw',
    decode(secret.replaceAll('-', '+').replaceAll('_', '/')),
    'AES-GCM',
    false,
    ['encrypt', 'decrypt']
  )
  const params = (iv, id, kind) => ({
    name: 'AES-GCM',
    iv,
    additionalData: bytes.encode('studio-v1/' + id + '/' + kind)
  })
  return {
    async seal(id, kind, description) {
      const iv = crypto.getRandomValues(new Uint8Array(12))
      const data = await crypto.subtle.encrypt(
        params(iv, id, kind),
        await key,
        bytes.encode(description)
      )
      return 'v1.' + encode(iv) + encode(new Uint8Array(data))
    },
    async open(id, kind, packet) {
      if (!packet.startsWith('v1.')) throw Error('Refresh the studio and scan a new QR code.')
      const data = decode(packet.slice(3))
      const plain = await crypto.subtle.decrypt(
        params(data.slice(0, 12), id, kind),
        await key,
        data.slice(12)
      )
      return new TextDecoder().decode(plain)
    }
  }
}

// Validate decrypted descriptions before handing them to the browser.
// No audio, TURN, server-reflexive or non-local IP candidates.
export function localCandidate(line) {
  const fields = line.split(' ')
  if (!line.startsWith('a=candidate:') || fields[6] !== 'typ' || fields[7] !== 'host') return false
  const address = fields[4]
  return (
    /^[a-z0-9-]+\.local$/i.test(address) ||
    (/^\d{1,3}(\.\d{1,3}){3}$/.test(address) &&
      address.split('.').every((part) => Number(part) <= 255) &&
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address)) ||
    /^(f[cd][0-9a-f]{2}|fe[89ab][0-9a-f]):[0-9a-f:]+$/i.test(address)
  )
}

export function localVideo(sdp) {
  if (
    !sdp.startsWith('v=0') ||
    /^m=(?!video |application )/m.test(sdp) ||
    (sdp.match(/^m=video /gm) ?? []).length !== 1
  )
    throw Error('Expected one video track and no audio.')
  return sdp
    .split(/\r?\n/)
    .filter((line) => !line.startsWith('a=candidate:') || localCandidate(line))
    .join('\r\n')
}
