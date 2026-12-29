import { photo as p } from "../photos";
import { biz, fx, open, page, reviews, s, to, type Design } from "./kit";

const f = (...pairs: [string, string][]) => pairs.map(([k, v]) => ({ k, v }));

/** Small shops and makers: products, a basket, an order on WhatsApp and payment by UPI. */
export const shop: Design = {
  design: "shop",
  lang: "en",
  biz: biz("Mitti Studio", "Cups, bowls and plates, made slowly by hand.", open("10:00", "19:00", [1]), { upi: "yourname@upi" }),
  theme: { ink: "#2B2029", ground: "#FFFFFF", tint: "#F6E7E6", dark: "#2F2A4A", accent: "#2D4BA0", second: "#E9A6A6", font: "craft", radius: 10, btn: "soft", card: "flat", bar: "solid", edge: "none" },
  words: { one: "Piece", many: "Pieces", per: "", book: "Shop", list: "How to care for it", ask: "order" },
  cats: ["Cups", "Bowls and plates", "Vases", "Workshops"],
  items: [
    { id: "stripe", name: "Striped morning cup", cat: "Cups", price: 650, img: p("potStripe"), more: [p("potCups"), p("potWheel")], tag: "Best loved", short: "Carved by hand, line by line. Holds 280 ml.", long: "No two are the same. The lines are cut into wet clay, so you feel them with your fingers.", facts: f(["Holds", "280 ml"], ["Height", "9 cm"], ["Made in", "8 days"], ["Dishwasher", "Yes"]), list: [{ t: "Wash", x: "By hand or in the dishwasher." }, { t: "Heat", x: "Fine in the microwave, not on a flame." }] },
    { id: "grey", name: "Speckled grey mug", cat: "Cups", price: 720, img: p("potGrey"), more: [p("potHands")], short: "Heavy, calm, with a round handle.", facts: f(["Holds", "320 ml"], ["Height", "8 cm"], ["Dishwasher", "Yes"]) },
    { id: "cups", name: "Four small cups", cat: "Cups", price: 1400, was: 1600, img: p("potCups"), more: [p("potVases")], tag: "Set of four", short: "For chai, kahwa or something stronger.", facts: f(["Holds", "120 ml each"], ["Pieces", "4"], ["Dishwasher", "Yes"]) },
    { id: "pinkset", name: "Rose breakfast set", cat: "Cups", price: 2400, img: p("potSet"), more: [p("potPink")], short: "A jug, a mug and a bowl that belong together.", facts: f(["Pieces", "3"], ["Made in", "12 days"], ["Dishwasher", "By hand is better"]) },
    { id: "blue", name: "Night sky bowls", cat: "Bowls and plates", price: 1800, img: p("potBlue"), more: [p("potLight")], tag: "New", short: "White outside, deep blue inside. Set of two.", facts: f(["Width", "16 cm"], ["Pieces", "2"], ["Dishwasher", "Yes"]) },
    { id: "sand", name: "Sand plate", cat: "Bowls and plates", price: 950, img: p("potPlate"), more: [p("potWhite")], short: "A little uneven, on purpose.", facts: f(["Width", "24 cm"], ["Dishwasher", "Yes"]) },
    { id: "white", name: "Ink-rim plate", cat: "Bowls and plates", price: 980, img: p("potWhite"), more: [p("potPlate")], short: "White with a thin dark line around it.", facts: f(["Width", "22 cm"], ["Dishwasher", "Yes"]) },
    { id: "pale", name: "Snow plate and cup", cat: "Bowls and plates", price: 1500, img: p("potLight"), more: [p("potBlue")], short: "For one person who takes breakfast seriously.", facts: f(["Pieces", "2"], ["Dishwasher", "Yes"]) },
    { id: "vases", name: "Bud vase", cat: "Vases", price: 1100, img: p("potVases"), more: [p("potBlue")], short: "One flower is enough.", facts: f(["Height", "18 cm"], ["Made in", "10 days"]) },
    { id: "jug", name: "Dark jug", cat: "Vases", price: 1900, img: p("potJug"), more: [p("potCarve")], short: "Black clay, no shine, very quiet.", out: true, facts: f(["Height", "22 cm"], ["Holds", "1 litre"]) },
    { id: "wheel", name: "Two hours at the wheel", cat: "Workshops", price: 1500, img: p("potWheel"), more: [p("potHands"), p("potCarve")], tag: "Saturdays", short: "Make two pieces. We fire them and send them to you.", facts: f(["Length", "2 hours"], ["Group", "Up to 6"], ["Age", "8 and older"]) },
  ],
  posts: [],
  fx: fx({ basket: true, notice: { on: true, text: "Free delivery over ₹2,000. We pack like we are sending it to our mother.", to: "" } }),
  pages: [
    page("home", "Home", [
      s("hero", "seam", "plain", { title: "Things you hold every morning", text: "Cups, bowls and plates from a small studio in Rishikesh. Made by hand, used every day.", b1: to("See the shelf", "page:shop"), b2: to("Join a workshop", "item:wheel"), img: p("potPink") }),
      s("tiles", "rail", "plain", { title: "By shelf", items: [{ img: p("potStripe"), t: "Cups", x: "From ₹650", to: "page:shop" }, { img: p("potBlue"), t: "Bowls", x: "From ₹950", to: "page:shop" }, { img: p("potPlate"), t: "Plates", x: "From ₹950", to: "page:shop" }, { img: p("potVases"), t: "Vases", x: "From ₹1,100", to: "page:shop" }, { img: p("potWheel"), t: "Workshops", x: "Saturdays", to: "item:wheel" }] }),
      s("items", "grid", "plain", { title: "Out of the kiln this week", link: to("Everything", "page:shop"), limit: 6 }),
      s("steps", "photos", "tint", { title: "Eight days in a cup's life", items: [{ img: p("potWheel"), t: "Wheel", x: "Ten minutes, if the hands are awake." }, { img: p("potCarve"), t: "Carving", x: "The next day, when the clay is like cheese." }, { img: p("potHands"), t: "Drying", x: "Slowly, for four days." }, { img: p("potCups"), t: "Two fires", x: "Then it is yours." }] }),
      s("story", "left", "dark", { title: "One wheel, two hands, no hurry", text: "Write your own story here. Who makes the pieces, where the clay comes from, and what breaks on a bad day.", img: p("potHands"), b1: to("About the studio", "page:about") }),
      s("quotes", undefined, "plain", reviews("From kitchens we have never seen")),
      s("faq", undefined, "tint", { title: "Before you order", b1: to("Ask us", "wa"), items: [{ q: "What if it arrives broken?", a: "Send a photo on the same day. We make you a new one." }, { q: "How long does delivery take?", a: "Write your own answer here, such as 3 to 6 working days in India." }, { q: "Do you make sets for cafes and hotels?", a: "Yes. Write to us with the number of pieces and your date." }, { q: "How do I pay?", a: "By UPI after we confirm your order on WhatsApp." }] }),
    ], { title: "Mitti Studio | Handmade cups, bowls and plates from Rishikesh", about: "Handmade cups, bowls, plates and vases from a small studio in Rishikesh. Order on WhatsApp, or join a workshop at the wheel." }),
    page("shop", "Shop", [s("items", "grid", "plain", { title: "The shelf", filters: true })]),
    page("about", "Studio", [s("story", "right", "plain", { title: "A room that smells of rain", text: "Write your own story here. The first pot, the first kiln, the first order from a stranger.", img: p("potCarve"), img2: p("potWheel") }), s("gallery", "mix", "tint", { items: [{ img: p("potWheel") }, { img: p("potHands") }, { img: p("potVases") }, { img: p("potCarve") }, { img: p("potJug") }, { img: p("potCups") }, { img: p("potSet") }] })]),
    page("contact", "Visit", [s("contact", undefined, "plain", { title: "Come and touch everything", text: "The studio is open every day but Tuesday." })]),
    page("basket", "Basket", [s("basket", undefined, "plain", { title: "Your basket" })], { menu: false }),
  ],
};
