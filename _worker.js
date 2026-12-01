/* grivetto.eu — Pages worker: apex→www, proxy dei path legacy verso l'host Aruba */
const ORIGIN = 'http://31.11.36.55';
const LEGACY = [/^\/hesk(\/|$)/i, /^\/aura-quiet-living(\/|$)/i, /^\/images(\/|$)/i, /\.php$/i];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'grivetto.eu') {
      url.hostname = 'www.grivetto.eu';
      return Response.redirect(url.toString(), 301);
    }

    if (LEGACY.some(re => re.test(url.pathname))) {
      const target = new URL(url.pathname + url.search, ORIGIN);
      const headers = new Headers(request.headers);
      headers.set('Host', 'www.grivetto.eu');
      headers.delete('cf-connecting-ip');
      const init = {
        method: request.method,
        headers,
        body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
        redirect: 'manual',
      };
      const res = await fetch(target.toString(), init);
      const out = new Response(res.body, res);
      out.headers.set('x-served-by', 'aruba-origin');
      return out;
    }

    return env.ASSETS.fetch(request);
  },
};
