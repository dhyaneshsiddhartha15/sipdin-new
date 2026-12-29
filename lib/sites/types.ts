/** Everything a customer's website is made of. The builder edits this, and the renderer turns it into pages. */

export type Img = { src: string; alt?: string; pos?: string };

/** `to` is one of: page:SLUG, item:ID, post:ID, wa, wa:TEXT, tel, mail, map, book, #SECTION, or a web address. */
export type Link = { label: string; to: string };

export type Bg = "plain" | "tint" | "dark" | "accent";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Data = Record<string, any>;

export type Section = { id: string; type: string; v?: string; bg?: Bg; gap?: "s" | "l"; hide?: boolean; d: Data };

export type Page = { id: string; slug: string; name: string; menu: boolean; title?: string; about?: string; sections: Section[] };

export type Item = {
  id: string;
  name: string;
  cat: string;
  price?: number;
  was?: number;
  img: Img;
  more?: Img[];
  short: string;
  long?: string;
  tag?: string;
  veg?: boolean;
  out?: boolean;
  facts: { k: string; v: string }[];
  list?: { t: string; x: string }[];
  yes?: string[];
  no?: string[];
};

export type Post = { id: string; title: string; date: string; img: Img; short: string; body: string };

export type Hours = { o: string; c: string; off?: boolean };

export type Biz = {
  name: string;
  line: string;
  logo?: Img;
  phone: string;
  wa: string;
  email: string;
  address: string;
  city: string;
  /** Monday first. */
  hours: Hours[];
  insta: string;
  fb: string;
  yt: string;
  upi: string;
  reg: string;
};

export type Theme = {
  ink: string;
  ground: string;
  tint: string;
  dark: string;
  accent: string;
  second: string;
  font: string;
  radius: number;
  btn: "pill" | "soft" | "square";
  card: "line" | "shadow" | "flat";
  bar: "solid" | "float" | "over";
  edge: "none" | "ridge" | "wave" | "scallop" | "slant" | "arch";
};

export type Words = { one: string; many: string; per: string; book: string; list: string; ask: "trip" | "stay" | "visit" | "order" | "sponsor" };

export type Fx = {
  notice: { on: boolean; text: string; to: string };
  popup: { on: boolean; title: string; text: string; label: string; to: string; after: number };
  basket: boolean;
  bar: boolean;
  ga: string;
  pixel: string;
};

export type Site = {
  v: 1;
  id: string;
  design: string;
  lang: string;
  biz: Biz;
  theme: Theme;
  words: Words;
  pages: Page[];
  cats: string[];
  items: Item[];
  posts: Post[];
  fx: Fx;
};
