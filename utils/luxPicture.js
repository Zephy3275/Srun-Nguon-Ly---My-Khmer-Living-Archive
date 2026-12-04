// LUXURY mode: the home banner's moon painting and the river behind the page
// are ONE tall picture (the river painting, 9:16). The banner shows its top
// part (the moon); the river background starts where the banner begins to fade
// (70% of its height) and shows exactly the pixels that come next. So as the
// banner fades out, the same picture continues underneath: no seam, no repeat.
// HeroSlideshow and RiverBackground both call pictureLayout() with the same
// numbers, so they always agree on the picture's size and place without
// having to talk to each other.

// Measured on the river picture: the moon's centre is 50.7% across and 19%
// down, and its radius is 17.5% of the picture's width.
export const MOON = { x: 0.507, y: 0.19, r: 0.175 };
export const MOON_AT = 0.45; // the moon's centre sits 45% down the banner
export const BAND = 0.45; // the moon video is the top 45% of the picture
export const FADE = 0.7; // the banner starts to fade 70% of the way down

// fw, fh: the banner's width and height; vh: the window's height (px).
// Returns the picture's width w and height h, where its left edge sits (left,
// never leaving a gap at either side), where its top sits relative to the
// banner's top (top, usually above it), and `cut`: the share of the picture's
// height that is above the banner's 70% line, where the river begins.
// The picture is made wide enough that (1) the moon video covers the whole
// banner and (2) the river below the cut still fills a whole window.
export function pictureLayout(fw, fh, vh) {
  let w = Math.max(
    fw,
    ((fh * MOON_AT) / MOON.y) * (9 / 16),
    ((fh * (1 - MOON_AT)) / (BAND - MOON.y)) * (9 / 16)
  );
  const cutFor = (width) => (fh * (FADE - MOON_AT)) / ((width * 16) / 9) + MOON.y;
  for (let i = 0; i < 4; i++) {
    const need = vh / ((1 - cutFor(w)) * (16 / 9));
    if (w >= need) break;
    w = need;
  }
  const h = (w * 16) / 9;
  return {
    w,
    h,
    left: Math.min(0, Math.max(fw - w, fw / 2 - MOON.x * w)),
    top: fh * MOON_AT - MOON.y * h,
    cut: cutFor(w),
  };
}
