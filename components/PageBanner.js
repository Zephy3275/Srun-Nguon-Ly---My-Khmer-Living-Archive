// A slim painted banner across the top of a page (Browse and Contribute), from
// the same Gemini series as the home page's hero: a moon over misty mountains,
// cropped to a wide strip. Decoration only: the picture holds no text, so its
// alt is empty, and the page's own heading comes after it.
//   name: which picture, "browse" or "contribute" (public/banner-<name>-*.webp)
//
// The strip is 22% of the window width tall, but never less than 150px (a
// phone shows the middle, around the moon) or more than 300px. Its bottom edge
// fades into the page, like the hero, so there is no hard line. A phone
// downloads the small copy (about 10 KB), a wide screen the large one (20-30 KB).
//
// In LUXURY mode (`lux`, from the "lux" cookie) it is the turning zodiac wheel
// instead (ZodiacBanner), in a taller banner. Off, nothing here changes.
import ZodiacBanner from "./ZodiacBanner.js";

const fade = "linear-gradient(180deg, black 72%, transparent 100%)";

const styles = {
  image: {
    display: "block",
    width: "100%",
    height: "clamp(150px, 22vw, 300px)",
    objectFit: "cover",
    objectPosition: "50% 22%", // keep the whole moon in view when the strip is cropped
    WebkitMaskImage: fade,
    maskImage: fade,
  },
};

export default function PageBanner({ name, lux, lang }) {
  if (lux) return <ZodiacBanner lang={lang} />;
  return (
    <img
      src={`/banner-${name}-2000.webp`}
      srcSet={`/banner-${name}-900.webp 900w, /banner-${name}-2000.webp 2000w`}
      sizes="100vw"
      alt=""
      fetchPriority="high"
      style={styles.image}
    />
  );
}
