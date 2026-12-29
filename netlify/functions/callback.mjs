// Netlify Function (v2): /callback.html — колбэк GitHub OAuth для Decap CMS.
// GitHub редиректит сюда с ?code=..., мы обмениваем его на access_token
// и отдаём страницу с postMessage, который передаёт токен в popup Decap.
export const config = { path: '/callback.html' };

const CLIENT_ID = process.env.OAUTH_CLIENT_ID;
const CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET;
const ORIGINS = (process.env.ORIGINS || 'jaak.netlify.app').split(',');
const REDIRECT_URI =
  process.env.REDIRECT_URL || 'https://jaak.netlify.app/callback.html';

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx < 0) continue;
    out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

export default async (req) => {
  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  if (!code) {
    return new Response('Missing code', { status: 400 });
  }

  // CSRF-проверка: state из query должен совпасть с cookie, выданной в /auth.
  const state = url.searchParams.get('state');
  const cookies = parseCookies(req.headers.get('cookie') || '');
  if (!state || !cookies.oauth_state || state !== cookies.oauth_state) {
    return new Response('Invalid state', { status: 403 });
  }

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const tokenJson = await tokenRes.json();
  const token = tokenJson.access_token;
  const message = token ? 'success' : 'error';
  const content = token ? { token, provider: 'github' } : JSON.stringify(tokenJson);

  const html = `<!DOCTYPE html><html><body><script>
(function () {
  function contains(arr, elem) {
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].indexOf('*') >= 0) {
        var regex = new RegExp(arr[i].replace(/\\./g, '\\\\.').replace(/\\*/g, '[\\\\w_-]+'));
        if (elem.match(regex) !== null) return true;
      } else if (arr[i] === elem) {
        return true;
      }
    }
    return false;
  }
  function receiveMessage(e) {
    if (!contains(${JSON.stringify(ORIGINS)}, e.origin.replace('https://', 'http://').replace('http://', ''))) {
      return;
    }
    window.opener.postMessage('authorization:github:${message}:${JSON.stringify(content)}', e.origin);
  }
  window.addEventListener('message', receiveMessage, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script></body></html>`;

  return new Response(html, { headers: { 'Content-Type': 'text/html' } });
};
