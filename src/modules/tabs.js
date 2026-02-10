/** Tab/session management: group tabs, save/restore sessions, auto-close old tabs. */
import { getAllRecords, putRecord } from './storage.js';

export async function smartGroupTabs() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const byDomain = tabs.reduce((acc, tab) => {
    try {
      const host = new URL(tab.url).hostname.replace('www.', '');
      (acc[host] ||= []).push(tab.id);
    } catch {
      // Ignore unsupported URLs.
    }
    return acc;
  }, {});

  for (const [host, tabIds] of Object.entries(byDomain)) {
    if (tabIds.length > 1) {
      const groupId = await chrome.tabs.group({ tabIds });
      await chrome.tabGroups.update(groupId, { title: host, color: 'blue' });
    }
  }
}

export async function saveCurrentSession(label = 'Session') {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  await putRecord('sessions', {
    id: crypto.randomUUID(),
    label,
    createdAt: Date.now(),
    tabs: tabs.map((t) => ({ title: t.title, url: t.url }))
  });
}

export async function getSavedSessions() {
  return getAllRecords('sessions');
}

export async function restoreSession(session) {
  for (const tab of session.tabs) {
    await chrome.tabs.create({ url: tab.url, active: false });
  }
}

export async function autoCloseTabs(maxAgeMinutes = 240) {
  const tabs = await chrome.tabs.query({});
  const threshold = Date.now() - maxAgeMinutes * 60 * 1000;
  tabs.forEach((tab) => {
    if (tab.lastAccessed && tab.lastAccessed < threshold && !tab.active && tab.id) {
      chrome.tabs.remove(tab.id);
    }
  });
}
