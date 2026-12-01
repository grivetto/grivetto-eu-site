/* diagnostica temporanea del proxy legacy */
const IP = '31.11.36.55';
const P = '/hesk/index.php';

async function probe(name, url, opts = {}) {
  try {
    const res = await fetch(url, { redirect: 'manual', ...opts });
    const text = await res.text();
    return { name, url, status: res.status, loc: res.headers.get('location'), body: text.slice(0, 60), cf: res.headers.get('cf-cache-status') };
  } catch (e) {
    return { name, url, error: String(e) };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/_diag') {
      const out = [];
      out.push(await probe('A-plain-www', 'https://www.grivetto.eu' + P));
      out.push(await probe('B-ro-www', 'https://www.grivetto.eu' + P, { cf: { resolveOverride: IP } }));
      out.push(await probe('C-webx-ro', 'https://webx.aruba.it' + P, { headers: { Host: 'www.grivetto.eu' }, cf: { resolveOverride: IP } }));
      out.push(await probe('D-origin-http', 'http://origin.grivetto.eu' + P, { headers: { Host: 'www.grivetto.eu' } }));
      out.push(await probe('E-ip-https', 'https://31.11.36.55' + P, { headers: { Host: 'www.grivetto.eu' } }));
      return Response.json(out);
    }
    return env.ASSETS.fetch(request);
  },
};
