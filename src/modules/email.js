/** Email utilities: local templates + schedule queue stored in IndexedDB. */
import { getAllRecords, putRecord } from './storage.js';

export async function saveTemplate(name, subject, body) {
  return putRecord('emailTemplates', { id: crypto.randomUUID(), name, subject, body, updatedAt: Date.now() });
}

export async function listTemplates() {
  return getAllRecords('emailTemplates');
}

export async function scheduleEmail(draft) {
  return putRecord('events', {
    id: crypto.randomUUID(),
    kind: 'scheduledEmail',
    scheduledFor: draft.scheduledFor,
    payload: draft,
    createdAt: Date.now()
  });
}
