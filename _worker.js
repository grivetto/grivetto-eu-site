/* grivetto.eu — Pages worker: apex→www, proxy dei path legacy verso l'host Aruba.
   I path legacy (help desk PHP, landing storiche, immagini) restano sull'hosting originale.
   L'origine si raggiunge via origin.grivetto.eu (record DNS-only): l'hosting condiviso
   risponde su qualunque Host del dominio. TLS sull’origine dedicata non è valido (cert generico Aruba),
   quindi il salto edge→origine resta in HTTP. */
const ORIGIN = 'http://origin.grivetto.eu';
const LEGACY = [/^\/hesk(\/|$)/i, /^\/aura-quiet-living(\/|$)/i, /^\/images(\/|$)/i, /\.php$/i];

function toOrigin(location, base) {
  const next = new URL(location, base);
  if (next.hostname === 'www.grivetto.eu' || next.hostname === 'grivetto.eu') next.hostname = 'origin.grivetto.eu';
  if (next.hostname.endsWith('grivetto.eu')) next.protocol = 'http:';
  return next;
}

async function fromOrigin(request, url) {
  let target = new URL(url.pathname + url.search, ORIGIN);
  for (let hop = 0; hop < 4; hop++) {
    const headers = new Headers(request.headers);
    headers.delete('cf-connecting-ip');
    headers.delete('host');
    const res = await fetch(target.toString(), {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
      redirect: 'manual',
    });
    const loc = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && loc) {
      target = toOrigin(loc, target);
      continue;
    }
    const out = new Response(res.body, res);
    out.headers.set('x-served-by', 'aruba-origin');
    return out;
  }
  return new Response('Too many redirects', { status: 508 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'grivetto.eu') {
      url.hostname = 'www.grivetto.eu';
      return Response.redirect(url.toString(), 301);
    }

    if (LEGACY.some(re => re.test(url.pathname))) return fromOrigin(request, url);

    return env.ASSETS.fetch(request);
  },
};
