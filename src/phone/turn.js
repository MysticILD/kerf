// Which way up the picture is.
//
// iPhones turn a page by themselves when they're leaned far enough, no page can stop them, and their own lock only
// holds them upright. So the game doesn't leave it to them: it knows how the picture should lie on the phone, and
// turns its own picture by whatever is missing from that. A song keeps the way it started. With "Play sideways" the
// picture lies on its side for good, which is made for a phone that is locked upright.
//
// Angles are the phone's own: 0 upright, 90 lying with its top to the left, 270 with its top to the right.

/** How the phone has turned the page. */
export const pageAngle = () => ((((window.orientation ?? screen.orientation?.angle ?? 0) % 360) + 360) % 360);

/** From a place on the page to one in the picture. turn: clockwise degrees of the picture on a page of w by h. */
export function toPicture(turn, w, h, x, y) {
  if (turn === 90) return [y, w - x];
  if (turn === 180) return [w - x, h - y];
  if (turn === 270) return [h - y, x];
  return [x, y];
}

/** What the phone's corners and bars take from the picture's edges, given what they take from the page's. */
export function edges(turn, { top, right, bottom, left }) {
  if (turn === 90) return { left: top, right: bottom, top: right, bottom: left };
  if (turn === 180) return { left: right, right: left, top: bottom, bottom: top };
  if (turn === 270) return { left: bottom, right: top, top: left, bottom: right };
  return { top, right, bottom, left };
}

export function lay(el, turn, w, h) {
  const over = turn % 180 !== 0;
  Object.assign(el.style, {
    width: `${over ? h : w}px`, height: `${over ? w : h}px`,
    transform: { 0: 'none', 90: `translate(${w}px,0) rotate(90deg)`, 180: `translate(${w}px,${h}px) rotate(180deg)`, 270: `translate(0,${h}px) rotate(-90deg)` }[turn],
  });
}

/** Android phones can be told. It only works on a full screen, and an iPhone says no. */
export function lock(angle) {
  const type = { 0: 'portrait-primary', 90: 'landscape-primary', 180: 'portrait-secondary', 270: 'landscape-secondary' }[angle];
  try { screen.orientation.lock(type)?.catch(() => {}); } catch { /* not here */ }
}

/**
 * Lists that are read on a turned sheet. Browsers scroll by the page's directions there, or not at all, so it's done
 * by hand: with the finger, and on for a moment after it let go. place: from a touch to a place in the picture.
 */
export function scrolls(sheet, turned, place) {
  let on = null;
  const last = (e) => place(e.changedTouches[0])[1];
  sheet.addEventListener('touchstart', (e) => {
    const list = turned() && e.touches.length === 1 && e.target.closest?.('.list, .rows');
    on = list ? { list, y: last(e), from: last(e), t: e.timeStamp, v: 0, moved: false } : null;
  }, { passive: true });
  sheet.addEventListener('touchmove', (e) => {
    if (!on) return;
    const y = last(e), dt = Math.max(1, e.timeStamp - on.t);
    if (!on.moved && Math.abs(y - on.from) < 8) return;
    on.moved = true;
    if (e.cancelable) e.preventDefault(); // it's no tap anymore
    on.list.scrollTop -= y - on.y;
    on.v += ((on.y - y) / dt - on.v) * 0.4;
    on.y = y; on.t = e.timeStamp;
  }, { passive: false });
  sheet.addEventListener('touchend', (e) => {
    const o = on;
    on = null;
    if (!o?.moved || e.timeStamp - o.t > 80) return;
    let t = performance.now(), v = o.v;
    const run = (now) => {
      if (on || Math.abs(v) < 0.02) return;
      const dt = Math.min(40, now - t);
      t = now;
      o.list.scrollTop += v * dt;
      v *= Math.exp(-dt / 325);
      requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  });
}
