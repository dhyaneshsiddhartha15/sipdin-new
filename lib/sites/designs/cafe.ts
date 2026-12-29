import { photo as p } from "../photos";
import { biz, fx, open, page, reviews, s, to, type Design } from "./kit";

const f = (k: string, v: string) => ({ k, v });

/** Cafes and restaurants: a real menu with a basket that turns into a WhatsApp order. */
export const cafe: Design = {
  design: "cafe",
  lang: "en",
  biz: biz("Cafe Adda", "Chai, coffee and food that is worth staying for.", open("08:00", "22:30"), { reg: "FSSAI licence: add yours" }),
  theme: { ink: "#3A0F1C", ground: "#FFEFF1", tint: "#FFD9DE", dark: "#47101F", accent: "#E5243F", second: "#FFC531", font: "poster", radius: 22, btn: "pill", card: "flat", bar: "solid", edge: "scallop" },
  words: { one: "Dish", many: "Dishes", per: "", book: "Order now", list: "Good to know", ask: "order" },
  cats: ["Breakfast", "Snacks", "Mains", "Coffee and chai", "Sweet"],
  items: [
    { id: "brunch", name: "Adda Big Breakfast", cat: "Breakfast", price: 349, veg: true, tag: "Everyone's favourite", img: p("brunch"), short: "Toast, eggs or paneer, fruit, and something sweet at the end.", facts: [f("Serves", "1 hungry person")] },
    { id: "croissant", name: "Filled croissant", cat: "Breakfast", price: 219, veg: true, img: p("croissant"), short: "Cheese, tomato and basil in a warm croissant.", facts: [] },
    { id: "pancakes", name: "Little pancakes", cat: "Breakfast", price: 199, veg: true, img: p("pancakes"), short: "With berries and local honey.", facts: [] },
    { id: "samosa", name: "Two samosas and chutney", cat: "Snacks", price: 60, veg: true, img: p("samosa"), short: "Fried when you order, not before.", facts: [] },
    { id: "vada", name: "Crisp vada", cat: "Snacks", price: 120, veg: true, img: p("vada"), short: "Three pieces with green chutney.", facts: [] },
    { id: "cutlet", name: "Beetroot cutlet", cat: "Snacks", price: 160, veg: true, img: p("cutlet"), short: "On a warm carrot sauce with greens.", facts: [] },
    { id: "burger", name: "Adda burger", cat: "Mains", price: 249, veg: false, tag: "New", img: p("burger"), short: "Chicken, cheese and our own hot sauce. Also with paneer.", facts: [] },
    { id: "pizza", name: "Wood-fired pizza", cat: "Mains", price: 399, veg: false, img: p("pizza"), short: "Ask for today's topping. A veg one is always there.", facts: [] },
    { id: "pasta", name: "Green pasta", cat: "Mains", price: 299, veg: true, img: p("pasta"), short: "Basil, walnut and a spoon of curd.", facts: [] },
    { id: "colour", name: "Garden plate", cat: "Mains", price: 279, veg: true, img: p("colourPlate"), short: "Roasted vegetables from this week's market.", facts: [] },
    { id: "chai", name: "Kadak chai with toast", cat: "Coffee and chai", price: 70, veg: true, tag: "Since day one", img: p("chaiToast"), short: "Strong, ginger, in a glass.", facts: [] },
    { id: "latte", name: "Latte", cat: "Coffee and chai", price: 160, veg: true, img: p("latte"), short: "Two shots, beans from Chikmagalur.", facts: [] },
    { id: "matcha", name: "Matcha latte", cat: "Coffee and chai", price: 220, veg: true, img: p("matcha"), short: "Green, creamy, not too sweet.", facts: [] },
    { id: "cold", name: "Cold coffee", cat: "Coffee and chai", price: 180, veg: true, img: p("shakes"), short: "Thick, with ice cream if you want it.", facts: [] },
    { id: "cheesecake", name: "Blueberry cheesecake", cat: "Sweet", price: 240, veg: true, img: p("cheesecake"), short: "One slice. Or don't share.", facts: [] },
    { id: "cakes", name: "Cake of the day", cat: "Sweet", price: 150, veg: true, img: p("cakes"), short: "Look at the counter, or ask us on WhatsApp.", facts: [] },
  ],
  posts: [],
  fx: fx({ basket: true, notice: { on: true, text: "Order on WhatsApp and skip the line.", to: "page:menu" } }),
  pages: [
    page("home", "Home", [
      s("hero", "poster", "plain", { title: "Come for chai, stay for lunch", text: "A loud little cafe with quiet corners, good coffee and a menu you can read before you come.", b1: to("See the menu", "page:menu"), b2: to("Find us", "map"), img: p("brunch"), badge: "Open till 10:30", run: "chai ✦ coffee ✦ breakfast all day ✦ wood-fired pizza ✦ cake ✦ " }),
      s("items", "rail", "plain", { title: "Eat this first", link: to("The whole menu", "page:menu"), tagged: true }),
      s("story", "right", "accent", { title: "Pink walls, serious food", text: "Write your own story here. Who cooks, where the recipes come from, and what the regulars order.", img: p("cafePink"), img2: p("cafeWood"), b1: to("See more photos", "page:photos") }),
      s("menu", "photos", "plain", { title: "Menu", text: "Tap Add, then send the whole order on WhatsApp.", note: "Tell us about allergies before you order." }),
      s("cards", "photos", "tint", { title: "More than a table", items: [{ img: p("cafeMural"), t: "Birthdays", x: "Up to 30 people, with a cake that was made here." }, { img: p("cafeWindow"), t: "Work here", x: "Fast Wi-Fi, plugs, and nobody asks you to leave." }, { img: p("cafeYellow"), t: "Book the room", x: "For meetings, workshops and small shows." }] }),
      s("quotes", undefined, "plain", reviews("Overheard at the tables")),
      s("contact", undefined, "tint", { title: "Find the pink door", text: "Two minutes from the main road." }),
    ], { title: "Cafe Adda | Cafe in Rishikesh with breakfast, coffee and pizza", about: "See the full menu with prices, order on WhatsApp, and find us on the map. Breakfast all day, coffee, wood-fired pizza and cake." }),
    page("menu", "Menu", [s("menu", "photos", "plain", { title: "Menu", text: "Add what you like. Your order goes to our WhatsApp.", note: "Tell us about allergies before you order." }), s("cta", "band", "accent", { title: "Coming with more than eight people?", text: "Tell us a day before, and we keep a long table.", b1: to("Keep a table", "wa:Namaste, I would like to keep a table for a group.") }, "s")]),
    page("photos", "Photos", [s("gallery", "mix", "plain", { title: "How it looks today", items: [{ img: p("cafePink"), k: "Room" }, { img: p("croissant"), k: "Food" }, { img: p("latte"), k: "Coffee" }, { img: p("cafeWood"), k: "Room" }, { img: p("burgerBig"), k: "Food" }, { img: p("cakes"), k: "Food" }, { img: p("matcha"), k: "Coffee" }, { img: p("cafeMural"), k: "Room" }, { img: p("pasta"), k: "Food" }, { img: p("cafeWindow"), k: "Room" }, { img: p("shakes"), k: "Coffee" }, { img: p("cheesecake"), k: "Food" }] })]),
    page("visit", "Visit", [s("contact", undefined, "plain", { title: "Find the pink door", text: "Parking is behind the building." }), s("faq", undefined, "tint", { title: "Quick answers", items: [{ q: "Do you deliver?", a: "Write your own rule here, such as free delivery within 3 km." }, { q: "Is there Jain food?", a: "Yes, ask us. We cook without onion and garlic on request." }, { q: "Can I pay with UPI?", a: "Yes. UPI, cards and cash." }] })]),
  ],
};
