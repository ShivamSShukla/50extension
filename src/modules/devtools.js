/** Developer/design helpers: CSS inspector, color picker, screenshot APIs. */

export function inspectElementStyles(element) {
  const styles = getComputedStyle(element);
  return {
    color: styles.color,
    backgroundColor: styles.backgroundColor,
    font: styles.font,
    margin: styles.margin,
    padding: styles.padding,
    border: styles.border
  };
}

export function enableColorPicker(onPick) {
  const input = document.createElement('input');
  input.type = 'color';
  input.style.position = 'fixed';
  input.style.top = '-100px';
  document.body.appendChild(input);
  input.addEventListener('input', () => onPick(input.value));
  input.click();
  setTimeout(() => input.remove(), 5000);
}

export async function captureVisibleTab() {
  return chrome.tabs.captureVisibleTab({ format: 'png' });
}
