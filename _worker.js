/* Fallback per il dominio *.pages.dev: i path legacy vivono sull'hosting Aruba,
   quindi qui si rimanda al dominio canonico, dove il worker di edge li proxa. */
const LEGACY = [/^\/hesk(\/|$)/i, /^\/aura-quiet-living(\/|$)/i, /^\/images(\/|$)/i, /\.php$/i];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (LEGACY.some(re => re.test(url.pathname))) {
      return Response.redirect('https://www.grivetto.eu' + url.pathname + url.search, 302);
    }
    return env.ASSETS.fetch(request);
  },
};
