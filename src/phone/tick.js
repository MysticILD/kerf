// The small knock a phone gives when a block is cut.
//
// Android has a call for it. An iPhone has none for pages, but its own switches knock when they flip, and on
// some versions of iOS (17.4 to 26.4, by what others found) a page may flip one itself. So a switch that is
// never shown gets flipped. Where that does nothing, nothing happens.
const GAP = 45; // ms; closer together they blur into a hum

let label = null;
let last = -1e9;

function makeSwitch() {
  const box = document.createElement('input');
  box.type = 'checkbox';
  if (!('switch' in box)) return false;
  box.setAttribute('switch', '');
  box.tabIndex = -1;
  label = document.createElement('label');
  label.setAttribute('aria-hidden', 'true');
  label.style.display = 'none'; // no box on the page, so no finger can land on it and nothing is laid out again
  label.append(box);
  document.head.append(label);
  return true;
}

export const canTick = () => !!navigator.vibrate || !!label || makeSwitch();

export function tick(ms) {
  const now = performance.now();
  if (now - last < GAP) return;
  last = now;
  if (navigator.vibrate) navigator.vibrate(ms);
  else if (label) label.click();
}
