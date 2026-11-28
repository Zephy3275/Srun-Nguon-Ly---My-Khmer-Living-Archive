// A small gold emblem in the style of the pressed top of a mooncake mould, seen
// from above: a wavy (scalloped) rim, two rings, a ring of twelve petals and a
// small eight-petal flower in the middle. Drawn in code (SVG), so it is sharp at
// any size and takes the site's gold from var(--accent). Decoration only:
// hidden from screen readers, no text in it.
//   size: the width and height in pixels.
//
// The drawing uses a 100 x 100 box centred on 0,0 (so the centre is 0,0 and the
// rim is about 45 from it).

// The scalloped rim: 16 small half circles that bulge outwards, set on a
// circle of radius 40. Each one starts where the last one ended.
const RIM_BUMPS = 16;
const RIM_RADIUS = 40;

function rimPath() {
  const point = (i) => {
    const angle = (i / RIM_BUMPS) * 2 * Math.PI;
    return [RIM_RADIUS * Math.cos(angle), RIM_RADIUS * Math.sin(angle)].map((n) => n.toFixed(2));
  };
  // Half the distance between two neighbouring points = the bump's radius.
  const bump = (RIM_RADIUS * Math.sin(Math.PI / RIM_BUMPS)).toFixed(2);
  let d = `M ${point(0).join(" ")}`;
  for (let i = 1; i <= RIM_BUMPS; i++) {
    d += ` A ${bump} ${bump} 0 0 1 ${point(i).join(" ")}`;
  }
  return `${d} Z`;
}

const RIM = rimPath();
const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

export default function MooncakeEmblem({ size = 72 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-50 -50 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block" }}
    >
      <g
        fill="none"
        strokeWidth="1.8"
        strokeLinejoin="round"
        style={{ stroke: "var(--accent)" }}
      >
        <path d={RIM} />
        <circle r="34" />
        <circle r="30.5" />
        {outerPetals.map((deg) => (
          <ellipse key={deg} cx="0" cy="-20.5" rx="4.4" ry="8.2" transform={`rotate(${deg})`} />
        ))}
        <circle r="10.5" />
        {innerPetals.map((deg) => (
          <ellipse key={deg} cx="0" cy="-5.6" rx="2.1" ry="3.6" transform={`rotate(${deg})`} />
        ))}
      </g>
      <circle r="1.6" style={{ fill: "var(--accent)" }} />
    </svg>
  );
}
