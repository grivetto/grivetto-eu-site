/* grivetto.eu — worker di edge.
   Serve il sito statico dalle Pages (grivetto-eu.pages.dev) e lascia sull'hosting
   originale Aruba i path legacy (help desk PHP, landing storiche, immagini), dove
   il vhost risponde solo a Host www.grivetto.eu. Un subrequest del worker verso il
   proprio hostname non rientra nel worker: arriva all'origine. */
const SITE = 'https://grivetto-eu.pages.dev';
const LEGACY = [/^\/hesk(\/|$)/i, /^\/aura-quiet-living(\/|$)/i, /^\/images(\/|$)/i, /\.php$/i];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'grivetto.eu') {
      url.hostname = 'www.grivetto.eu';
      return Response.redirect(url.toString(), 301);
    }

    if (LEGACY.some(re => re.test(url.pathname))) {
      const res = await fetch(new Request(url.toString(), request));
      const out = new Response(res.body, res);
      out.headers.set('x-served-by', 'aruba-origin');
      return out;
    }

    const target = new URL(url.pathname + url.search, SITE);
    const init = { method: request.method, headers: request.headers, redirect: 'follow' };
    if (!['GET', 'HEAD'].includes(request.method)) init.body = request.body;
    const res = await fetch(target.toString(), init);
    return new Response(res.body, res);
  },
};
