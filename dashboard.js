import { getSavedSessions } from './src/modules/tabs.js';
import { getSyncSettings, setSyncSettings } from './src/modules/storage.js';
import { DEFAULT_SETTINGS, MESSAGE_TYPES } from './src/modules/constants.js';

const darkMode = document.getElementById('darkMode');
const autoCloseMinutes = document.getElementById('autoCloseMinutes');
const sessionsList = document.getElementById('sessionsList');
const analytics = document.getElementById('analytics');

async function loadSettings() {
  const { omnisuiteSettings } = await getSyncSettings({ omnisuiteSettings: DEFAULT_SETTINGS });
  darkMode.checked = Boolean(omnisuiteSettings.darkMode);
  autoCloseMinutes.value = String(omnisuiteSettings.autoCloseMinutes);
}

async function renderSessions() {
  const sessions = await getSavedSessions();
  sessionsList.innerHTML = '';

  sessions
    .sort((a, b) => b.createdAt - a.createdAt)
    .forEach((session) => {
      const li = document.createElement('li');
      li.textContent = `${session.label} • ${session.tabs.length} tabs • ${new Date(session.createdAt).toLocaleString()}`;
      const restoreBtn = document.createElement('button');
      restoreBtn.textContent = 'Restore';
      restoreBtn.onclick = () => chrome.runtime.sendMessage({ type: MESSAGE_TYPES.RESTORE_SESSION, session });
      li.appendChild(restoreBtn);
      sessionsList.appendChild(li);
    });
}

document.getElementById('saveSettings').onclick = async () => {
  const { omnisuiteSettings } = await getSyncSettings({ omnisuiteSettings: DEFAULT_SETTINGS });
  await setSyncSettings({
    omnisuiteSettings: {
      ...omnisuiteSettings,
      darkMode: darkMode.checked,
      autoCloseMinutes: Number(autoCloseMinutes.value || DEFAULT_SETTINGS.autoCloseMinutes)
    }
  });

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id) {
    await chrome.tabs.sendMessage(tab.id, {
      type: MESSAGE_TYPES.TOGGLE_DARK_MODE,
      enabled: darkMode.checked
    });
  }
};

document.getElementById('saveExpander').onclick = async () => {
  const shortcut = document.getElementById('shortcut').value.trim();
  const expanded = document.getElementById('expanded').value.trim();
  if (!shortcut || !expanded) return;

  const { omnisuiteSettings } = await getSyncSettings({ omnisuiteSettings: DEFAULT_SETTINGS });
  await setSyncSettings({
    omnisuiteSettings: {
      ...omnisuiteSettings,
      textExpanders: {
        ...(omnisuiteSettings.textExpanders || {}),
        [shortcut]: expanded
      }
    }
  });
};

document.getElementById('refreshSessions').onclick = renderSessions;

document.getElementById('loadAnalytics').onclick = async () => {
  const res = await chrome.runtime.sendMessage({ type: MESSAGE_TYPES.GET_HISTORY_PATTERNS });
  analytics.textContent = JSON.stringify(res.data || [], null, 2);
};

await loadSettings();
await renderSessions();
