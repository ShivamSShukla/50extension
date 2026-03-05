/** Productivity + writing tools: grammar heuristics, text expanders, snippets. */
import { getAllRecords, putRecord } from './storage.js';

const RULES = [
  { id: 'double-space', regex: /\s{2,}/g, message: 'Multiple spaces detected.' },
  { id: 'teh', regex: /\bteh\b/gi, message: 'Possible typo: "teh" → "the".' },
  { id: 'passive', regex: /\b(was|were|is|are|been|be)\s+\w+ed\b/gi, message: 'Potential passive voice.' }
];

export function runGrammarSuggestions(text) {
  const suggestions = [];
  RULES.forEach((rule) => {
    let match;
    while ((match = rule.regex.exec(text)) !== null) {
      suggestions.push({ rule: rule.id, message: rule.message, index: match.index, value: match[0] });
    }
    rule.regex.lastIndex = 0;
  });
  return suggestions;
}

export async function saveSnippet(title, content) {
  return putRecord('snippets', { id: crypto.randomUUID(), title, content, updatedAt: Date.now() });
}

export async function listSnippets() {
  return getAllRecords('snippets');
}

export function applyTextExpanders(text, expanders = {}) {
  return Object.entries(expanders).reduce(
    (acc, [shortcut, expanded]) => acc.replaceAll(shortcut, expanded),
    text
  );
}
