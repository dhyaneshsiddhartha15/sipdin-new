/** The letters a design can use. The files are in /public/fonts/sites and travel with every download. */

type File = { family: string; file: string; weight: string; hindi?: boolean; arabic?: boolean; stretch?: string };

export type FontPair = { name: string; head: string; body: string; weight: number; track: string; upper?: boolean; scale: number; lead: number; wide?: string; files: File[] };

const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const HINDI = "U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF";

const ARABIC = "U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFC";

/** Every website in Arabic adds these letters. Latin names keep the letters of the design. */
export const ARABIC_FONT = "IBM Plex Sans Arabic";
const PLEX: File[] = [
  { family: ARABIC_FONT, file: "plex-ar-400", weight: "100 450", arabic: true },
  { family: ARABIC_FONT, file: "plex-ar-600", weight: "451 900", arabic: true },
];

const MUKTA: File[] = [
  { family: "Mukta", file: "mukta-400", weight: "400" },
  { family: "Mukta", file: "mukta-600", weight: "600 700" },
  { family: "Mukta", file: "mukta-hi-400", weight: "400", hindi: true },
  { family: "Mukta", file: "mukta-hi-600", weight: "600 700", hindi: true },
];

export const FONTS: Record<string, FontPair> = {
  temple: { name: "Temple", head: "Rozha One", body: "Mukta", weight: 400, track: "0", scale: 1.02, lead: 1.04, files: [{ family: "Rozha One", file: "rozha", weight: "400" }, { family: "Rozha One", file: "rozha-hi", weight: "400", hindi: true }, ...MUKTA] },
  lodge: { name: "Lodge", head: "Gilda Display", body: "Hanken Grotesk", weight: 400, track: "-0.01em", scale: 1.04, lead: 1.06, files: [{ family: "Gilda Display", file: "gilda", weight: "400" }, { family: "Hanken Grotesk", file: "hanken", weight: "100 900" }] },
  poster: { name: "Poster", head: "Shrikhand", body: "Karla", weight: 400, track: "0", scale: 0.96, lead: 1.02, files: [{ family: "Shrikhand", file: "shrikhand", weight: "400" }, { family: "Karla", file: "karla", weight: "200 800" }] },
  calm: { name: "Calm", head: "Marcellus", body: "Albert Sans", weight: 400, track: "-0.01em", scale: 1, lead: 1.08, files: [{ family: "Marcellus", file: "marcellus", weight: "400" }, { family: "Albert Sans", file: "albert", weight: "100 900" }] },
  power: { name: "Power", head: "Archivo", body: "Archivo", weight: 850, track: "-0.02em", upper: true, scale: 0.84, lead: 0.98, wide: "118%", files: [{ family: "Archivo", file: "archivo", weight: "100 900", stretch: "62% 125%" }] },
  friend: { name: "Friendly", head: "Anek Latin", body: "Anek Latin", weight: 750, track: "-0.03em", scale: 1.1, lead: 0.98, files: [{ family: "Anek Latin", file: "anek", weight: "100 800", stretch: "75% 125%" }, { family: "Anek Latin", file: "anek-hi", weight: "100 800", hindi: true }] },
  craft: { name: "Craft", head: "Young Serif", body: "Instrument Sans", weight: 400, track: "-0.015em", scale: 0.95, lead: 1.08, files: [{ family: "Young Serif", file: "youngserif", weight: "400" }, { family: "Instrument Sans", file: "instrument", weight: "400 700", stretch: "75% 100%" }] },
  clear: { name: "Clear", head: "Manrope", body: "Manrope", weight: 750, track: "-0.035em", scale: 0.93, lead: 1.08, files: [{ family: "Manrope", file: "manrope", weight: "200 800" }] },
  modern: { name: "Modern", head: "Bricolage Grotesque", body: "Figtree", weight: 700, track: "-0.03em", scale: 0.98, lead: 1.02, files: [{ family: "Bricolage Grotesque", file: "bricolage", weight: "200 800", stretch: "75% 100%" }, { family: "Figtree", file: "figtree", weight: "300 900" }] },
  hindi: { name: "Hindi and English", head: "Baloo 2", body: "Mukta", weight: 750, track: "-0.01em", scale: 1.04, lead: 1.08, files: [{ family: "Baloo 2", file: "baloo", weight: "400 800" }, { family: "Baloo 2", file: "baloo-hi", weight: "400 800", hindi: true }, ...MUKTA] },
};

export const fontOf = (key: string) => FONTS[key] ?? FONTS.clear;

/** `base` is the folder with the font files, such as "/fonts/sites/" or "fonts/". */
export function fontCss(key: string, base: string) {
  const files = (key === "arabic" ? PLEX : fontOf(key).files).map(
    (f) => `@font-face{font-family:"${f.family}";font-weight:${f.weight};${f.stretch ? `font-stretch:${f.stretch};` : ""}font-display:swap;src:url("${base}${f.file}.woff2") format("woff2");unicode-range:${f.hindi ? HINDI : f.arabic ? ARABIC : LATIN}}`,
  );
  if (key === "arabic") return files.join("\n");
  return `${files.join("\n")}\n@font-face{font-family:"Rupee";font-weight:100 900;font-display:swap;src:url("${base}rupee.woff2") format("woff2");unicode-range:U+20B9}`;
}

export const fontFiles = (key: string, arabic = false) => [...fontOf(key).files.map((f) => f.file), ...(arabic ? PLEX.map((f) => f.file) : []), "rupee"];
