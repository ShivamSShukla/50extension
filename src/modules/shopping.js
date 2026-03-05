/** Shopping tools: local wishlist + in-page price observations. */
import { getAllRecords, putRecord } from './storage.js';

export async function addWishlistItem(item) {
  return putRecord('wishlists', { id: crypto.randomUUID(), ...item, createdAt: Date.now() });
}

export async function listWishlist() {
  return getAllRecords('wishlists');
}

export async function trackPrice(url, price) {
  return putRecord('priceHistory', {
    id: crypto.randomUUID(),
    url,
    price,
    capturedAt: Date.now()
  });
}

export function detectVisiblePrices(doc = document) {
  const priceRegex = /(\$|€|£)\s?\d{1,4}(?:[\.,]\d{2})?/;
  return [...doc.querySelectorAll('body *')]
    .slice(0, 500)
    .map((el) => el.innerText?.trim())
    .filter(Boolean)
    .map((text) => text.match(priceRegex)?.[0])
    .filter(Boolean)
    .slice(0, 30);
}
