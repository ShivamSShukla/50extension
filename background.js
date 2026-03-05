import { getAllRecords } from './src/modules/storage.js';
import { autoCloseTabs, restoreSession, saveCurrentSession, smartGroupTabs } from './src/modules/tabs.js';
import { computeHistoryPatterns } from './src/modules/analytics.js';
import { DEFAULT_SETTINGS, MESSAGE_TYPES } from './src/modules/constants.js';

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.storage.sync.set({ omnisuiteSettings: DEFAULT_SETTINGS });
  chrome.alarms.create('autoCloseTabs', { periodInMinutes: 60 });
  chrome.alarms.create('scheduledEmailSweep', { periodInMinutes: 5 });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'autoCloseTabs') {
    const { omnisuiteSettings } = await chrome.storage.sync.get({ omnisuiteSettings: DEFAULT_SETTINGS });
    await autoCloseTabs(omnisuiteSettings.autoCloseMinutes);
    return;
  }

  if (alarm.name === 'scheduledEmailSweep') {
    const events = await getAllRecords('events');
    const due = events.filter((event) => event.kind === 'scheduledEmail' && event.scheduledFor <= Date.now());
    if (due.length > 0) {
      await chrome.storage.local.set({ dueEmailDrafts: due });
    }
  }
});

chrome.commands.onCommand.addListener((command) => {
  if (command !== 'open-command-palette') return;
  chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => {
    if (tab?.id) {
      chrome.tabs.sendMessage(tab.id, { type: MESSAGE_TYPES.OPEN_COMMAND_PALETTE });
    }
  });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    switch (message.type) {
      case MESSAGE_TYPES.GROUP_TABS:
        await smartGroupTabs();
        sendResponse({ ok: true });
        return;
      case MESSAGE_TYPES.SAVE_SESSION:
        await saveCurrentSession(message.label || 'Quick Save');
        sendResponse({ ok: true });
        return;
      case MESSAGE_TYPES.RESTORE_SESSION:
        await restoreSession(message.session);
        sendResponse({ ok: true });
        return;
      case MESSAGE_TYPES.GET_HISTORY_PATTERNS:
        sendResponse({ ok: true, data: await computeHistoryPatterns() });
        return;
      default:
        sendResponse({ ok: false, error: 'Unknown action' });
    }
  })();
  return true;
});
