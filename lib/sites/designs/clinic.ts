import { photo as p } from "../photos";
import { biz, fx, open, page, reviews, s, to, type Design } from "./kit";

/** Clinics: who the doctor is, when they sit, what a visit costs, and one tap for an appointment. */
export const clinic: Design = {
  design: "clinic",
  lang: "en",
  biz: biz("Nirog Clinic", "A family clinic where the doctor has time.", open("09:00", "20:00", [6]), { city: "Dehradun", reg: "Clinic registration: add yours" }),
  theme: { ink: "#0F2433", ground: "#FFFFFF", tint: "#E9F3F6", dark: "#0E3044", accent: "#00758A", second: "#FF8A65", font: "clear", radius: 18, btn: "pill", card: "line", bar: "solid", edge: "none" },
  words: { one: "Service", many: "Services", per: "a visit", book: "Ask for an appointment", list: "What happens", ask: "visit" },
  cats: ["Doctor", "Teeth", "Movement"],
  items: [
    { id: "gp", name: "General check-up", cat: "Doctor", price: 500, img: p("docTablet"), more: [p("docHands"), p("docFamily")], tag: "Same day", short: "Fever, cough, sugar, blood pressure, or just a worry.", long: "Bring your old reports and the medicines you take now. The doctor explains everything in Hindi or English.", facts: [{ k: "Time", v: "20 minutes" }, { k: "Doctor", v: "Dr. Your Name" }, { k: "Days", v: "Mon to Sat" }, { k: "Follow-up", v: "Free within 7 days" }], list: [{ t: "1", x: "You talk. The doctor listens and writes." }, { t: "2", x: "A check of pulse, pressure and what hurts." }, { t: "3", x: "A plan in plain words, on paper and on WhatsApp." }] },
    { id: "senior", name: "Visit for older parents", cat: "Doctor", price: 800, img: p("docTalk"), more: [p("docHands")], short: "A longer talk, with time for every tablet on the list.", facts: [{ k: "Time", v: "40 minutes" }, { k: "Doctor", v: "Dr. Your Name" }, { k: "Days", v: "Tue and Fri" }] },
    { id: "teeth", name: "Dental check and cleaning", cat: "Teeth", price: 900, img: p("dentalRoom"), more: [p("tooth")], short: "See your teeth on the screen, then decide.", facts: [{ k: "Time", v: "45 minutes" }, { k: "Doctor", v: "Dr. Your Name" }, { k: "Days", v: "Mon, Wed, Sat" }] },
    { id: "root", name: "Root canal", cat: "Teeth", price: 4500, img: p("tooth"), more: [p("dentalRoom")], short: "You get the full price before we begin.", facts: [{ k: "Visits", v: "1 to 3" }, { k: "Doctor", v: "Dr. Your Name" }, { k: "Days", v: "By appointment" }] },
    { id: "physio", name: "Physiotherapy", cat: "Movement", price: 600, img: p("physio"), more: [p("clinicRoom")], short: "Back, knee, shoulder, or after an operation.", facts: [{ k: "Time", v: "45 minutes" }, { k: "Therapist", v: "Name here" }, { k: "Days", v: "Mon to Sat" }] },
  ],
  posts: [
    { id: "reports", title: "Which papers to bring", date: "2026-12-08", img: p("docHands"), short: "Two minutes at home save ten in the clinic.", body: "Bring your last reports, even old ones.\n\nBring the strips of the medicines you take now. The names are hard to remember.\n\nWrite down three things you want to ask. It is easy to forget them in the room." },
  ],
  fx: fx({ notice: { on: true, text: "In an emergency, call 112 or go to the nearest hospital.", to: "" } }),
  pages: [
    page("home", "Home", [
      s("hero", "split", "plain", { title: "A doctor who looks up from the screen", text: "Family medicine, teeth and physiotherapy under one roof in Dehradun. You know the price and the time before you come.", b1: to("Ask for an appointment", "book"), b2: to("Call the clinic", "tel"), img: p("docMan"), cardIcon: "clock", cardTitle: "Usually seen the same day", cardText: "Monday to Saturday, 9 am to 8 pm", facts: [{ v: "₹500", l: "for a check-up" }, { v: "20 min", l: "with the doctor" }] }),
      s("cards", "icons", "tint", { title: "What brings you here?", items: [{ icon: "stethoscope", t: "I don't feel well", x: "Fever, cough, stomach, or a feeling you can't name.", to: "item:gp" }, { icon: "heart-pulse", t: "Sugar or blood pressure", x: "Regular checks and a plan you can follow.", to: "item:gp" }, { icon: "smile", t: "My teeth", x: "Check, cleaning, filling or root canal.", to: "item:teeth" }, { icon: "bone", t: "Back or knee", x: "Physiotherapy with a plan for home.", to: "item:physio" }] }),
      s("people", undefined, "plain", { title: "Your doctors", text: "Write the real degrees and registration numbers here.", items: [{ img: p("docMan"), t: "Dr. Your Name", k: "MBBS, MD, family medicine", x: "Monday to Saturday, 9 am to 2 pm" }, { img: p("docWoman"), t: "Dr. Your Name", k: "BDS, dentist", x: "Monday, Wednesday, Saturday" }, { img: p("docYoung"), t: "Name here", k: "BPT, physiotherapist", x: "Monday to Saturday, 3 pm to 8 pm" }] }),
      s("items", "rows", "tint", { title: "Prices, so you can plan", link: to("All services", "page:services"), limit: 3 }),
      s("steps", "row", "plain", { title: "Your first visit", items: [{ t: "Send a message", x: "Say what hurts and when you can come." }, { t: "Get a time", x: "A real time, not a token number." }, { t: "See the doctor", x: "Bring old reports and your medicines." }, { t: "Leave with a plan", x: "On paper and on your WhatsApp." }] }),
      s("story", "left", "dark", { title: "The door is low and the queue is short", text: "Write about your clinic here. A ramp at the door, a clean toilet, drinking water, and somebody at the desk who smiles.", img: p("clinicRoom") }),
      s("quotes", undefined, "plain", reviews("From our patients")),
      s("faq", undefined, "tint", { title: "Good to know", b1: to("Ask the desk", "wa"), items: [{ q: "Do I need an appointment?", a: "It saves you waiting. In the morning we also keep places for people who walk in." }, { q: "Which payments do you take?", a: "UPI, card and cash. Write here which insurance you accept." }, { q: "Can I get my reports on WhatsApp?", a: "Yes, if you ask for it at the desk." }] }),
      s("contact", undefined, "plain", { title: "Find the clinic", text: "There is a ramp at the door and parking in front." }),
    ], { title: "Nirog Clinic | Family doctor, dentist and physiotherapy in Dehradun", about: "Family medicine, dental care and physiotherapy in Dehradun. See doctors, timings and prices, and ask for an appointment on WhatsApp." }),
    page("services", "Services and prices", [s("text", undefined, "tint", { title: "Services and prices", text: "You hear the full price before any treatment starts." }, "s"), s("items", "grid", "plain", { filters: true })]),
    page("doctors", "Doctors", [s("people", undefined, "plain", { title: "Doctors and timings", items: [{ img: p("docMan"), t: "Dr. Your Name", k: "MBBS, MD, family medicine", x: "Monday to Saturday, 9 am to 2 pm" }, { img: p("docWoman"), t: "Dr. Your Name", k: "BDS, dentist", x: "Monday, Wednesday, Saturday" }, { img: p("docYoung"), t: "Name here", k: "BPT, physiotherapist", x: "Monday to Saturday, 3 pm to 8 pm" }] })]),
    page("advice", "Advice", [s("news", undefined, "plain", { title: "Small advice, plain words", text: "Not a replacement for a visit." })]),
    page("contact", "Contact", [s("contact", undefined, "plain", { title: "Find the clinic", text: "There is a ramp at the door and parking in front." }), s("form", undefined, "tint", { title: "Ask for an appointment", text: "We answer on WhatsApp during opening hours." })]),
  ],
};
