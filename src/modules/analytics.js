/** Local history analytics: revisit likelihood based on frequency and recency. */

export async function computeHistoryPatterns(days = 30) {
  const startTime = Date.now() - days * 24 * 60 * 60 * 1000;
  const items = await chrome.history.search({ text: '', startTime, maxResults: 10000 });
  return items
    .map((item) => {
      const ageDays = Math.max((Date.now() - (item.lastVisitTime || Date.now())) / 86400000, 0.1);
      const revisitScore = Number((((item.visitCount || 0) * 1.8) / ageDays).toFixed(2));
      return {
        title: item.title,
        url: item.url,
        visitCount: item.visitCount || 0,
        lastVisitTime: item.lastVisitTime,
        revisitScore
      };
    })
    .sort((a, b) => b.revisitScore - a.revisitScore)
    .slice(0, 50);
}
