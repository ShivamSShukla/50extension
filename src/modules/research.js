/** Research tools: read-later and article extraction heuristics. */
import { getAllRecords, putRecord } from './storage.js';

export async function saveReadLater(entry) {
  return putRecord('readLater', { id: crypto.randomUUID(), savedAt: Date.now(), ...entry });
}

export function extractArticleFromDocument(doc = document) {
  const title = doc.title;
  const candidates = [...doc.querySelectorAll('article, main, [role="main"], .post, .article')];
  const best = candidates.sort((a, b) => b.innerText.length - a.innerText.length)[0] || doc.body;
  return {
    title,
    text: best.innerText.trim(),
    html: best.innerHTML
  };
}

export function enableReaderMode() {
  const article = extractArticleFromDocument(document);
  const overlay = document.createElement('div');
  overlay.id = 'omnisuite-reader-mode';
  overlay.innerHTML = `<div style="max-width:840px;margin:0 auto;padding:40px;font-size:18px;line-height:1.7;background:#fdfdfd;color:#1a1a1a">\n<h1>${article.title}</h1>\n<article>${article.html}</article>\n</div>`;
  Object.assign(overlay.style, {
    position: 'fixed', inset: '0', overflowY: 'auto', background: '#f1f1f1', zIndex: '2147483646'
  });
  overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

export async function listReadLater() {
  return getAllRecords('readLater');
}
