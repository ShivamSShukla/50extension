(() => {
  /** Gmail page enhancer: quick templates and local send-later stamp in compose windows. */

  function injectEnhancements() {
    const composeToolbars = document.querySelectorAll('div[aria-label="More send options"], div[command="Files"]');
    composeToolbars.forEach((toolbar) => {
      if (toolbar.parentElement?.querySelector('.omni-gmail-tools')) return;
      const wrapper = document.createElement('div');
      wrapper.className = 'omni-gmail-tools';
      wrapper.style.cssText = 'display:flex;gap:8px;margin-left:8px;';

      const templateBtn = document.createElement('button');
      templateBtn.textContent = 'Insert Template';
      templateBtn.type = 'button';
      templateBtn.onclick = async () => {
        const { defaultTemplate } = await chrome.storage.sync.get({ defaultTemplate: 'Hello,\n\nThanks for your message.\n\nRegards,' });
        const editable = document.querySelector('div[aria-label="Message Body"]');
        if (editable) editable.innerText = `${defaultTemplate}\n${editable.innerText || ''}`;
      };

      const scheduleBtn = document.createElement('button');
      scheduleBtn.textContent = 'Schedule Local';
      scheduleBtn.type = 'button';
      scheduleBtn.onclick = async () => {
        const subject = document.querySelector('input[name="subjectbox"]')?.value || '(No Subject)';
        const body = document.querySelector('div[aria-label="Message Body"]')?.innerText || '';
        const scheduledFor = Date.now() + 15 * 60 * 1000;
        const key = `localSchedule:${crypto.randomUUID()}`;
        await chrome.storage.local.set({
          [key]: { subject, body, scheduledFor, createdAt: Date.now() }
        });
        scheduleBtn.textContent = 'Scheduled +15m';
      };

      wrapper.append(templateBtn, scheduleBtn);
      toolbar.parentElement?.appendChild(wrapper);
    });
  }

  const observer = new MutationObserver(injectEnhancements);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  injectEnhancements();
})();
