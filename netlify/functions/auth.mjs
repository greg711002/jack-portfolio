// Netlify Function (v2): /auth — начало OAuth-флоу для Decap CMS.
// Popup Decap открывает {base_url}/auth?provider=github&scope=repo
// Здесь мы редиректим пользователя на GitHub /login/oauth/authorize.
import { randomBytes } from 'node:crypto';

export const config = { path: '/auth' };

const CLIENT_ID = process.env.OAUTH_CLIENT_ID;

export default async (req) => {
  const url = new URL(req.url);
  const scope = url.searchParams.get('scope') || 'repo,user';
  const redirectUri =
    process.env.REDIRECT_URL || 'https://jaak.netlify.app/callback.html';

  // CSRF-защита: случайный state сохраняем в HttpOnly cookie и сверяем в callback.
  const state = randomBytes(16).toString('hex');

  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', CLIENT_ID);
  authorize.searchParams.set('redirect_uri', redirectUri);
  authorize.searchParams.set('scope', scope);
  authorize.searchParams.set('state', state);

  const response = Response.redirect(authorize.toString(), 302);
  const secure =
    (req.headers.get('x-forwarded-proto') || '') === 'https' ? '; Secure' : '';
  response.headers.set(
    'Set-Cookie',
    `oauth_state=${state}; HttpOnly; SameSite=Lax; Path=/; Max-Age=600${secure}`
  );
  return response;
};
