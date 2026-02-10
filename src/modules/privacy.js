/** Privacy/security: tracker detection + local vault using Web Crypto AES-GCM. */
import { getAllRecords, putRecord } from './storage.js';

const TRACKER_PATTERNS = [
  'google-analytics.com',
  'doubleclick.net',
  'facebook.net',
  'hotjar.com',
  'segment.com'
];

export function detectTrackers(doc = document) {
  const sources = [...doc.querySelectorAll('script[src], img[src], iframe[src]')].map(
    (n) => n.src || ''
  );
  return TRACKER_PATTERNS.flatMap((pattern) =>
    sources.filter((src) => src.includes(pattern)).map((src) => ({ pattern, src }))
  );
}

async function deriveKey(passphrase, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function saveVaultSecret(label, value, passphrase) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(value));
  await putRecord('vault', {
    id: crypto.randomUUID(),
    label,
    salt: Array.from(salt),
    iv: Array.from(iv),
    data: Array.from(new Uint8Array(ciphertext)),
    createdAt: Date.now()
  });
}

export async function listVaultSecrets() {
  return getAllRecords('vault');
}
