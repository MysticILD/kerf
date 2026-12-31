// Plays the phone version in a pretend phone: touches, turning and a camera are made up here.
import { launch } from './browser.mjs';

export const SIZES = { tall: [390, 844], wide: [844, 390] };
export const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
export async function openPhone(way = 'tall', { scale = 2, ua = IPHONE, before = '' } = {}) {
  const [width, height] = SIZES[way] || way;
  return launch({ width, height, phone: { ua, scale, before } });
}
