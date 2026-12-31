// The whole screen for the game. Android gives it to a page that asks for it during a tap. An iPhone doesn't, and an
// iPad takes it back at the first swipe down, so there the game has to be opened from the Home Screen.
export const apple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
const alone = () => navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;

export const needsHome = () => apple() && !alone();

/** then: what can only be done on a full screen */
export function fill(then) {
  if (apple()) return;
  if (alone() || document.fullscreenElement) { then(); return; }
  document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })?.then(then).catch(() => { /* it works with bars as well */ });
}

export function leave() {
  if (!apple()) try { screen.orientation?.unlock(); } catch { /* nothing was locked */ }
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
