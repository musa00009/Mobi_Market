// Central API helper — all requests go through http://localhost:5000

const BASE = 'http://localhost:5000';

async function request(method, path, body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${BASE}${path}`, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}

// ── Auth ──────────────────────────────────────────────────────────────
export const login  = (email, password, role) => request('POST', '/api/auth/login',  { email, password, role });
export const signup = (body)                  => request('POST', '/api/auth/signup', body);

// ── Products ──────────────────────────────────────────────────────────
export const getProducts = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request('GET', `/api/products${qs ? '?' + qs : ''}`);
};

export const addProduct = (product) => request('POST', '/api/products', product);

export const deleteProduct = (id, seller_email, role) =>
  request('DELETE', `/api/products/${id}`, { seller_email, role });

// ── Users (admin) ─────────────────────────────────────────────────────
export const getUsers   = ()   => request('GET',    '/api/users');
export const deleteUser = (id) => request('DELETE', `/api/users/${id}`);

// ── Chats ─────────────────────────────────────────────────────────────
export const getChats       = (user_email)           => request('GET',   `/api/chats?user_email=${encodeURIComponent(user_email)}`);
export const createChat     = (body)                 => request('POST',  '/api/chats', body);
export const deleteChat     = (id)                   => request('DELETE',`/api/chats/${id}`);
export const getChatMessages= (chatId)               => request('GET',   `/api/chats/${chatId}/messages`);
export const sendMessage    = (chatId, body)         => request('POST',  `/api/chats/${chatId}/messages`, body);
export const markChatRead   = (chatId)               => request('PATCH', `/api/chats/${chatId}/read`);

// ── Wishlist ──────────────────────────────────────────────────────────
export const getWishlist        = (user_email)            => request('GET',   `/api/wishlist?user_email=${encodeURIComponent(user_email)}`);
export const addToWishlist      = (user_email, product_id)=> request('POST',  '/api/wishlist', { user_email, product_id });
export const removeFromWishlist = (user_email, product_id)=> request('DELETE',`/api/wishlist/${product_id}`, { user_email });

