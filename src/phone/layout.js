// Blocks reach the glass in a field this large. On a phone they are bigger than in the headset and nearly touch,
// and the rows stand further apart, so that a thumb has something to hit.
export const FIT = { size: 1.24, tall: { kx: 1, ky: 1.28 }, wide: { kx: 1.12, ky: 1.14 } };
export const MID = 1.38; // the height of the middle row's middle, metres
export const GLASS = -0.9; // where a block is on its beat
export const WIDE = 4 * 0.6 - 0.02; // four lanes, from edge to edge
const TALL = 1.62; // three rows, before they are spread
const MOST = 270; // pixels to the metre, so that a tablet doesn't get blocks as large as a hand

/** Where a screen of w by h pixels puts the field. in: what its corners and bars take from each edge. */
export function layout(w, h, n = { top: 0, right: 0, bottom: 0, left: 0 }) {
  const tall = h > w;
  const { kx, ky } = tall ? FIT.tall : FIT.wide;
  const high = (TALL - 0.58) * ky + 0.58; // three rows of blocks
  const foot = Math.max(n.bottom, 8);
  const px = Math.min(MOST, w / (WIDE * kx), tall ? h / (high * 1.7) : (h - foot - 6) / high);
  // Thumbs come from the bottom of a standing phone and from the sides of a lying one.
  const at = tall ? Math.min(h * 0.63, h - foot - (high * px) / 2 - 20) : (h - foot + 4) / 2;
  // How far up the track ends. The further it is above the field, the longer a block can be seen coming.
  const end = tall ? h * 0.3 : h * 0.24;
  const back = tall ? 4.4 : 3.1;
  return { kx, ky, px, at, back, high: MID + (at - end) / px };
}
