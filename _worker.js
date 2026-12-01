/* grivetto.eu — Pages worker: apex→www, proxy dei path legacy verso l'host Aruba.
   I path legacy (help desk PHP, landing storiche, immagini) restano sull'hosting originale:
   si raggiunge l'origine con resolveOverride, così Host e SNI restano www.grivetto.eu. */
const ORIGIN_IP = '31.11.36.55';
const LEGACY = [/^\/hesk(\/|$)/i, /^\/aura-quiet-living(\/|$)/i, /^\/images(\/|$)/i, /\.php$/i];

async function fromOrigin(request, url) {
  let target = new URL(url.pathname + url.search, 'https://www.grivetto.eu');
  for (let hop = 0; hop < 4; hop++) {
    const headers = new Headers(request.headers);
    headers.delete('cf-connecting-ip');
    headers.delete('host');
    const res = await fetch(target.toString(), {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
      redirect: 'manual',
      cf: { resolveOverride: ORIGIN_IP, cacheEverything: false },
    });
    const loc = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && loc && new URL(loc, target).hostname === 'www.grivetto.eu') {
      target = new URL(loc, target);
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
