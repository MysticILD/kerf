// The whole screen for the game. Android gives it to a page that asks for it during a tap. An iPhone doesn't, and an
// iPad takes it back at the first swipe down, so there the game has to be opened from the Home Screen.
const apple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
const alone = () => navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;

export const needsHome = () => apple() && !alone();

export function fill() {
  if (apple() || alone() || document.fullscreenElement) return;
  document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => { /* it works with bars as well */ });
}

export function leave() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
