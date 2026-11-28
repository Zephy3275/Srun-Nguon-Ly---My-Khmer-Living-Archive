// A decorative border: a thin gold band with the Chinese key-fret pattern (回),
// a squared spiral repeated along a top and a bottom rail, like the carved
// borders on mooncake boxes and window lattices. Decoration only, hidden from
// screen readers, no image file.
//
// How it is drawn: one 24 x 22 tile of the pattern is a tiny SVG (the two rails
// and one spiral). It is used as a MASK that repeats sideways, and the gold
// comes from the background colour showing through it, so the colour stays
// the site's own var(--accent). The outer box fades the band out at both ends.

const tile =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='22'>" +
  "<path d='M0 1H24M0 21H24M18 21V5H6V15H14V9H10' fill='none' stroke='black' stroke-width='1.3'/>" +
  "</svg>\")";

const fadeEnds =
  "linear-gradient(90deg, transparent, black 18%, black 82%, transparent)";

const styles = {
  outer: {
    WebkitMaskImage: fadeEnds,
    maskImage: fadeEnds,
  },
  band: {
    height: 22,
    backgroundColor: "var(--accent)",
    opacity: 0.55,
    WebkitMaskImage: tile,
    maskImage: tile,
    WebkitMaskRepeat: "repeat-x",
    maskRepeat: "repeat-x",
    WebkitMaskSize: "24px 22px",
    maskSize: "24px 22px",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  },
};

// `style` sets the space around the strip (for example a top margin).
export default function LatticeStrip({ style }) {
  return (
    <div aria-hidden="true" style={{ ...styles.outer, ...style }}>
      <div style={styles.band} />
    </div>
  );
}
