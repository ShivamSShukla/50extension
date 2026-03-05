/** SEO/marketing heuristics from page DOM and metadata. */

export function analyzePageSEO(doc = document) {
  const title = doc.querySelector('title')?.innerText || '';
  const description = doc.querySelector('meta[name="description"]')?.content || '';
  const headings = [...doc.querySelectorAll('h1,h2,h3')].map((h) => h.innerText.trim()).filter(Boolean);
  const links = [...doc.querySelectorAll('a[href]')];
  const internal = [];
  const external = [];

  links.forEach((l) => {
    try {
      const u = new URL(l.href, location.href);
      (u.hostname === location.hostname ? internal : external).push(u.href);
    } catch {
      // noop
    }
  });

  const text = doc.body?.innerText?.toLowerCase() || '';
  const words = text.match(/\b[a-z]{3,}\b/g) || [];
  const density = Object.entries(words.reduce((acc, w) => ((acc[w] = (acc[w] || 0) + 1), acc), {}))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word, count]) => ({ word, count, ratio: Number((count / Math.max(words.length, 1)).toFixed(4)) }));

  return { title, description, headings, internalLinks: internal.length, externalLinks: external.length, keywordDensity: density };
}
