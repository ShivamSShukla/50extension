(() => {
  /** Global page augmentations for OmniSuite Pro. */
  const paletteId = 'omnisuite-palette';

  function escapeHtml(raw) {
    const div = document.createElement('div');
    div.textContent = raw;
    return div.innerHTML;
  }

  function createPalette() {
    if (document.getElementById(paletteId)) return;

    const wrapper = document.createElement('div');
    wrapper.id = paletteId;
    wrapper.innerHTML = `
      <div class="omnisuite-card" role="dialog" aria-label="OmniSuite command palette">
        <input id="omni-cmd" placeholder="Type command (reader, dark, print, seo, price, trackers)" />
        <pre id="omni-output"></pre>
      </div>`;

    const style = document.createElement('style');
    style.textContent = `
      #${paletteId}{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:2147483647;display:flex;align-items:flex-start;justify-content:center;padding-top:10vh}
      #${paletteId} .omnisuite-card{width:min(720px,90vw);background:#fff;border-radius:12px;padding:14px;box-shadow:0 20px 60px rgba(0,0,0,.24)}
      #omni-cmd{width:100%;padding:12px;border:1px solid #ddd;border-radius:8px;font-size:16px}
      #omni-output{max-height:40vh;overflow:auto;background:#f7f7f7;padding:8px;border-radius:6px}
      html.omni-dark{filter:invert(1) hue-rotate(180deg)} html.omni-dark img, html.omni-dark video{filter:invert(1) hue-rotate(180deg)}
    `;

    wrapper.appendChild(style);
    document.body.appendChild(wrapper);

    wrapper.addEventListener('click', (event) => {
      if (event.target === wrapper) wrapper.remove();
    });

    const input = wrapper.querySelector('#omni-cmd');
    const output = wrapper.querySelector('#omni-output');
    input.focus();

    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      const cmd = input.value.trim().toLowerCase();

      if (cmd === 'reader') {
        runReaderMode();
        output.textContent = 'Reader mode enabled.';
      } else if (cmd === 'dark') {
        document.documentElement.classList.toggle('omni-dark');
        output.textContent = 'Dark mode toggled.';
      } else if (cmd === 'print') {
        optimizePrint();
        output.textContent = 'Print optimization enabled.';
      } else if (cmd === 'seo') {
        output.textContent = JSON.stringify(getSeoReport(), null, 2);
      } else if (cmd === 'price') {
        output.textContent = JSON.stringify(findPrices(), null, 2);
      } else if (cmd === 'trackers') {
        output.textContent = JSON.stringify(detectTrackers(), null, 2);
      } else {
        output.textContent = 'Unknown command.';
      }
    });
  }

  function runReaderMode() {
    const existing = document.getElementById('omni-reader');
    if (existing) existing.remove();

    const article = document.querySelector('article, main, [role="main"]') || document.body;
    const layer = document.createElement('div');
    layer.id = 'omni-reader';
    layer.style.cssText = 'position:fixed;inset:0;overflow:auto;background:#f4f4f4;z-index:2147483646;padding:24px;';
    layer.innerHTML = `<div style="max-width:860px;margin:auto;background:#fff;padding:30px;border-radius:10px"><h1>${escapeHtml(document.title)}</h1>${article.innerHTML}</div>`;
    layer.addEventListener('click', (event) => {
      if (event.target === layer) layer.remove();
    });
    document.body.appendChild(layer);
  }

  function optimizePrint() {
    if (document.getElementById('omni-print-style')) return;
    const style = document.createElement('style');
    style.id = 'omni-print-style';
    style.textContent = '@media print{nav,footer,aside,.ad,[class*="banner"],[role="complementary"]{display:none!important}}';
    document.head.appendChild(style);
  }

  function getSeoReport() {
    const title = document.title || '';
    const description = document.querySelector('meta[name="description"]')?.content || '';
    const h1 = [...document.querySelectorAll('h1')].map((node) => node.innerText.trim()).filter(Boolean);
    const links = [...document.querySelectorAll('a[href]')];
    const external = links.filter((link) => {
      try {
        return new URL(link.href, location.href).hostname !== location.hostname;
      } catch {
        return false;
      }
    }).length;

    return {
      titleLength: title.length,
      descriptionLength: description.length,
      h1Count: h1.length,
      totalLinks: links.length,
      externalLinks: external
    };
  }

  function findPrices() {
    const regex = /(\$|€|£)\s?\d{1,4}(?:[\.,]\d{2})?/g;
    const unique = new Set();

    (document.body?.innerText || '')
      .split('\n')
      .slice(0, 600)
      .forEach((line) => {
        const matches = line.match(regex);
        if (!matches) return;
        matches.forEach((price) => unique.add(price));
      });

    return [...unique].slice(0, 50);
  }

  function detectTrackers() {
    const patterns = ['google-analytics.com', 'doubleclick.net', 'facebook.net', 'hotjar.com', 'segment.com'];
    const srcs = [...document.querySelectorAll('script[src],iframe[src],img[src]')].map((node) => node.src);
    return srcs.filter((src) => patterns.some((pattern) => src.includes(pattern)));
  }

  const observer = new MutationObserver(() => {
    const prices = findPrices();
    if (prices.length === 0) return;

    chrome.storage.local.set({
      [`prices:${location.hostname}`]: {
        updatedAt: Date.now(),
        prices: prices.slice(0, 10),
        url: location.href
      }
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.type === 'OMNI_OPEN_PALETTE') {
      createPalette();
      sendResponse({ ok: true });
      return;
    }

    if (msg.type === 'OMNI_TRACKER_SCAN') {
      sendResponse({ ok: true, trackers: detectTrackers() });
      return;
    }

    if (msg.type === 'OMNI_TOGGLE_DARK_MODE') {
      document.documentElement.classList.toggle('omni-dark', Boolean(msg.enabled));
      sendResponse({ ok: true });
      return;
    }

    if (msg.type === 'OMNI_OPTIMIZE_PRINT') {
      optimizePrint();
      sendResponse({ ok: true });
    }
  });
})();
