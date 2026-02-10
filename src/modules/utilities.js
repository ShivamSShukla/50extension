/** Utility enhancements: dark mode, print optimization, command palette definition. */

export function toggleDarkMode(enabled) {
  document.documentElement.style.colorScheme = enabled ? 'dark' : 'light';
  document.documentElement.classList.toggle('omnisuite-dark', enabled);
}

export function optimizeForPrint(doc = document) {
  const style = doc.createElement('style');
  style.textContent = `@media print { nav, aside, footer, video, .ads, [role="banner"] { display:none !important; } body { font-size: 12pt; line-height: 1.5; } }`;
  doc.head.appendChild(style);
}

export const COMMANDS = [
  { id: 'group-tabs', label: 'Smart Group Tabs' },
  { id: 'save-session', label: 'Save Current Session' },
  { id: 'reader-mode', label: 'Enable Reader Mode' },
  { id: 'seo-analyze', label: 'Analyze Current Page SEO' }
];
