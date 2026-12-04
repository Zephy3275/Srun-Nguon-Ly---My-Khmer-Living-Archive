import {
  Cormorant_Garamond,
  Jost,
  Noto_Sans_Khmer,
  Noto_Serif_Khmer,
} from "next/font/google";
import "./globals.css";
import GateIntro from "../components/GateIntro.js";
import NightSky from "../components/NightSky.js";
import SiteHeader from "../components/SiteHeader.js";
import { getLang } from "../utils/lang.js";
import { getLux } from "../utils/lux.js";
import { archive, t } from "../utils/strings.js";

// Fonts come with Next.js (next/font/google): they are downloaded when the site
// is built and served from our own site, not from Google at visit time. Each
// font sets a CSS variable on <html>; globals.css puts them in order
// (--font-heading, --font-body). A browser picks a font per character, so an
// English letter uses the first font and a Khmer letter falls through to the
// Khmer font, even inside one sentence.
const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--f-heading",
  display: "swap",
});
const bodyFont = Jost({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
});
const khmerSans = Noto_Sans_Khmer({
  subsets: ["khmer"],
  variable: "--f-khmer-sans",
  display: "swap",
});
const khmerSerif = Noto_Serif_Khmer({
  subsets: ["khmer"],
  variable: "--f-khmer-serif",
  display: "swap",
});

const fontVariables = [
  headingFont.variable,
  bodyFont.variable,
  khmerSans.variable,
  khmerSerif.variable,
].join(" ");

// The browser tab title and the search-engine description, in the chosen
// language. English mixed case in the tab, as before (H1 is the capitals form).
export async function generateMetadata() {
  const lang = await getLang();
  return {
    title: `${archive(lang, "name")} — ${lang === "km" ? t(lang, "H1") : "Khmer Living Archive"}`,
    description: archive(lang, "description"),
  };
}

export default async function RootLayout({ children }) {
  // The page language follows the switch: Khmer only -> "km", otherwise "en"
  // (the Khmer parts of "both" carry their own lang="km").
  const lang = await getLang();
  // Luxury mode (the "lux" cookie, off by default). When it is on, <body> gets
  // class "lux", which the luxury looks in globals.css hang on.
  const lux = await getLux();
  return (
    <html lang={lang === "km" ? "km" : "en"} className={fontVariables}>
      <body
        className={lux ? "lux" : undefined}
        style={{
          margin: 0,
          backgroundColor: "var(--bg)",
          color: "var(--text)",
          fontFamily: "var(--font-body)",
          minHeight: "100vh",
        }}
      >
        <NightSky />
        <SiteHeader lang={lang} lux={lux} />
        {children}
        {/* Draws nothing until the LUXURY switch is turned on (then the gate clip). */}
        <GateIntro lang={lang} />
      </body>
    </html>
  );
}
