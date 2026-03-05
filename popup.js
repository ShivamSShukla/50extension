import { runGrammarSuggestions } from './src/modules/productivity.js';
import { MESSAGE_TYPES } from './src/modules/constants.js';

const output = document.getElementById('output');
const say = (value) => {
  output.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
};

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

document.getElementById('groupTabs').onclick = async () => {
  const res = await chrome.runtime.sendMessage({ type: MESSAGE_TYPES.GROUP_TABS });
  say(res.ok ? 'Tabs grouped by domain.' : res.error);
};

document.getElementById('saveSession').onclick = async () => {
  const res = await chrome.runtime.sendMessage({ type: MESSAGE_TYPES.SAVE_SESSION, label: 'Popup Save' });
  say(res.ok ? 'Session saved.' : res.error);
};

document.getElementById('readerMode').onclick = async () => {
  const tab = await getActiveTab();
  if (!tab?.id) return;
  await chrome.tabs.sendMessage(tab.id, { type: MESSAGE_TYPES.OPEN_COMMAND_PALETTE });
  say('Command palette opened. Type "reader" and press Enter.');
};

document.getElementById('seoScan').onclick = async () => {
  const tab = await getActiveTab();
  if (!tab?.id) return;
  await chrome.tabs.sendMessage(tab.id, { type: MESSAGE_TYPES.OPEN_COMMAND_PALETTE });
  say('Command palette opened. Type "seo" and press Enter.');
};

document.getElementById('trackerScan').onclick = async () => {
  const tab = await getActiveTab();
  if (!tab?.id) return;
  const res = await chrome.tabs.sendMessage(tab.id, { type: MESSAGE_TYPES.TRACKER_SCAN });
  say(res?.trackers?.length ? res.trackers : 'No known trackers found on this page.');
};

document.getElementById('openDashboard').onclick = () => chrome.runtime.openOptionsPage();

say({
  grammarEngineSample: runGrammarSuggestions('This  is teh sample sentence that was written badly.'),
  hint: 'Use Ctrl+Shift+K to open the command palette on any page.'
});
