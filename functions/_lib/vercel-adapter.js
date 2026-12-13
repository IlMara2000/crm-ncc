// Adattatore Cloudflare Pages Functions -> handler stile Vercel (req, res).
//
// Gli handler in api/ restano l'unica implementazione: su Vercel li chiama
// la piattaforma, su Cloudflare li chiama questo adattatore. Nessuna logica
// duplicata e nessuna modifica agli handler esistenti.
//
// Richiede compatibility_flags = ["nodejs_compat"] in wrangler.toml:
// gli handler usano Buffer, node:crypto (crm-ncc) e leggono process.env,
// che qui viene popolato con le variabili/secret impostate su Pages
// (context.env). Solo i valori stringa vengono copiati: eventuali binding
// (KV, R2, ...) non sono variabili d'ambiente.

export function adapt(handler) {
  return async (context) => {
    const { request, env } = context
    const url = new URL(request.url)

    if (typeof process !== 'undefined' && process.env) {
      for (const [key, value] of Object.entries(env || {})) {
        if (typeof value === 'string') process.env[key] = value
      }
    }

    const headers = {}
    request.headers.forEach((value, key) => {
      headers[key.toLowerCase()] = value
    })
    if (!headers.host) headers.host = url.host
    if (!headers['x-forwarded-host']) headers['x-forwarded-host'] = url.host
    if (!headers['x-forwarded-proto']) headers['x-forwarded-proto'] = url.protocol.replace(':', '')

    let body
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const text = await request.text()
      if (text) {
        try {
          body = JSON.parse(text)
        } catch {
          body = text
        }
      }
    }

    const req = {
      method: request.method,
      headers,
      url: `${url.pathname}${url.search}`,
      body,
    }

    const res = {
      statusCode: 200,
      headers: {},
      body: undefined,
      setHeader(name, value) {
        this.headers[name.toLowerCase()] = value
        return this
      },
      status(code) {
        this.statusCode = code
        return this
      },
      json(payload) {
        if (!this.headers['content-type']) {
          this.headers['content-type'] = 'application/json; charset=utf-8'
        }
        return this.end(JSON.stringify(payload))
      },
      end(chunk) {
        this.body = chunk
        return this
      },
    }

    try {
      await handler(req, res)
    } catch (error) {
      console.error(error)
      return new Response(
        JSON.stringify({ ok: false, error: 'Errore interno del backend' }),
        {
          status: 500,
          headers: {
            'content-type': 'application/json; charset=utf-8',
            'cache-control': 'no-store',
          },
        },
      )
    }

    // Parita' con gli header /api/* di vercel.json: _headers di Pages non
    // si applica alle risposte delle Functions.
    if (!res.headers['cache-control']) res.headers['cache-control'] = 'no-store'

    const responseBody =
      request.method === 'HEAD' || res.body === undefined ? null : res.body
    return new Response(responseBody, { status: res.statusCode, headers: res.headers })
  }
}
