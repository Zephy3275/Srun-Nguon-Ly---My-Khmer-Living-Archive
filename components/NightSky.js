// The night sky behind every page, in two layers. Rendered once, in
// app/layout.js. Decoration only: hidden from screen readers, and it never
// catches a click. Everything is drawn in app/globals.css.
//
// 1. The FAR layer (.night-sky), pinned to the window: the page scrolls over
//    it, so the sky never runs out lower down (before, it only covered the top
//    of the page and the rest went flat and dark). It holds:
//      the sky itself: a blue gradient, a cobalt glow at the top, a teal glow
//        at the top right, a faint teal mist along the bottom, still stars;
//      two sets of twinkling stars (.twinkle-a, .twinkle-b), at different
//        speeds so they never pulse together;
//      a faint band of mist drifting slowly sideways (.mist-drift).
// 2. The NEAR layer (.night-near), as tall as the whole page: soft nebula
//    clouds and brighter stars that scroll WITH the page. While you scroll they
//    slide past and the far sky stays still, which gives a sense of depth.
//
// The twinkle and the mist stand still for visitors whose system asks for
// reduced motion. Text over the sky stays readable thanks to a soft dark halo
// around the letters (the body's text-shadow in globals.css).

export default function NightSky() {
  return (
    <>
      <div aria-hidden="true" className="night-sky">
        <span className="twinkle twinkle-a" />
        <span className="twinkle twinkle-b" />
        <span className="mist-drift" />
      </div>
      <div aria-hidden="true" className="night-near" />
    </>
  );
}
