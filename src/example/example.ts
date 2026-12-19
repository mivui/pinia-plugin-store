import { createPinia } from 'pinia';

import { storePlugin } from '..';

const store = createPinia();

function encrypt(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function decrypt(value: string): string {
  const binary = atob(value);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const plugin = storePlugin({
  stores: ['theme_store', { name: 'user_store', storage: sessionStorage }],
  storage: localStorage,
  encrypt,
  decrypt,
});

store.use(plugin);

export default store;
