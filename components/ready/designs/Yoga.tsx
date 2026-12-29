/** Yoga — ready-made design for yoga schools, studios and retreats: courses with dates, the daily timetable, the teacher. */

import { yogaFont } from "../fonts";
import Photo from "../Photo";
import type { DesignProps, Look } from "./types";

export const YOGA_LOOKS: Look[] = [
  { label: "River", ink: "#0E4351", ground: "#E4F0F1", accent: "#F4AE4B" },
  { label: "Marigold", ink: "#6A2C0A", ground: "#FFF0D2", accent: "#F59A23" },
  { label: "Plum", ink: "#452148", ground: "#F4EAF3", accent: "#F2B279" },
];

const COURSES = [
  { name: "100 hours", text: "A first step, 11 days", start: "1 February", price: "₹28,000" },
  { name: "200 hours", text: "Teacher training, 24 days", start: "1 March", price: "₹62,000" },
  { name: "300 hours", text: "For teachers, 28 days", start: "5 April", price: "₹78,000" },
];
const DAY = [["6:00", "Breathing and quiet sitting"], ["7:30", "Morning practice"], ["9:30", "Breakfast"], ["11:00", "Philosophy, or how the body works"], ["4:00", "Alignment class"], ["6:30", "Evening by the river"]];

export default function Yoga({ name, place, look }: DesignProps) {
  const c = YOGA_LOOKS[look] ?? YOGA_LOOKS[0];
  const head = yogaFont.style;
  return (
    <div className="font-['Inter']" style={{ color: c.ink, backgroundColor: "#ffffff" }}>
      <header className="@3xl:grid @3xl:min-h-[700px] @3xl:grid-cols-[1.05fr_1fr]" style={{ backgroundColor: c.ink }}>
        <div className="flex flex-col px-6 pb-10 pt-6 text-white @3xl:px-12 @3xl:pb-14 @3xl:pt-9">
          <p className="text-[21px] leading-tight @3xl:text-[25px]" style={head}>{name}</p>
          <h2 className="mt-12 text-balance text-[46px] leading-[1.06] @3xl:mt-auto @3xl:text-[76px]" style={head}>Learn yoga where the river slows down</h2>
          <p className="mt-4 max-w-[440px] text-[18px] leading-relaxed text-white/90 @3xl:text-[20px]">Courses and daily classes in {place}, in small groups, in English and Hindi.</p>
          <button type="button" data-act="WhatsApp" className="mt-7 min-h-[56px] self-start rounded-full px-8 text-[17px] font-semibold text-[#241503] @3xl:mb-auto" style={{ backgroundColor: c.accent }}>Ask about a course</button>
        </div>
        <div className="relative h-[330px] @3xl:h-auto"><Photo id="1721544608294-fb8a28f1d832" alt="The Ganga at Rishikesh with hills in evening light" eager /></div>
      </header>

      <section className="px-6 py-14 @3xl:px-12 @3xl:py-24">
        <h3 className="text-[38px] leading-tight @3xl:text-[54px]" style={head}>Next courses</h3>
        <ul className="mt-6 border-t @3xl:mt-9" style={{ borderColor: `${c.ink}40` }}>
          {COURSES.map((course) => (
            <li key={course.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b py-5 @3xl:grid-cols-[1.2fr_1.4fr_1fr_1fr_auto]" style={{ borderColor: `${c.ink}40` }}>
              <span className="text-[28px] leading-tight @3xl:text-[34px]" style={head}>{course.name}</span>
              <span className="order-3 col-span-2 text-[16px] opacity-85 @3xl:order-none @3xl:col-span-1 @3xl:text-[17px]">{course.text}</span>
              <span className="order-4 text-[16px] @3xl:order-none @3xl:text-[17px]">Starts {course.start}</span>
              <span className="text-[19px] font-semibold">{course.price}</span>
              <button type="button" data-act="WhatsApp" className="order-5 min-h-[44px] justify-self-end rounded-full border px-5 text-[16px] font-semibold @3xl:order-none" style={{ borderColor: c.ink }}>Ask</button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[16px] opacity-85">The fee covers the course, a room and three vegetarian meals a day.</p>
      </section>

      <section style={{ backgroundColor: c.ground }}>
        <div className="px-6 py-14 @3xl:grid @3xl:grid-cols-2 @3xl:items-center @3xl:gap-16 @3xl:px-12 @3xl:py-24">
          <div className="relative h-[260px] overflow-hidden rounded-[28px] @3xl:order-2 @3xl:h-[560px]"><Photo id="1526718583451-e88ebf774771" alt="People practising together in a garden" /></div>
          <div className="mt-9 @3xl:mt-0">
            <h3 className="text-[38px] leading-tight @3xl:text-[54px]" style={head}>One day here</h3>
            <ol className="mt-5">
              {DAY.map(([time, text]) => (
                <li key={time} className="flex gap-5 py-2.5 text-[18px]"><span className="w-[52px] shrink-0 font-semibold tabular-nums">{time}</span>{text}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 @3xl:grid @3xl:grid-cols-[1fr_1.2fr] @3xl:items-center @3xl:gap-16 @3xl:px-12 @3xl:py-24">
        <div className="relative h-[380px] overflow-hidden rounded-[28px] @3xl:h-[560px]"><Photo id="1593811167562-9cef47bfc4d7" alt="A teacher holding a singing bowl" /></div>
        <div className="mt-8 @3xl:mt-0">
          <h3 className="text-[38px] leading-tight @3xl:text-[54px]" style={head}>Your teacher</h3>
          <p className="mt-4 text-[18px] leading-relaxed">Here people read who will teach them: where you learned, how long you have taught and what a class with you feels like. This is the part students read twice.</p>
          <p className="mt-6 text-[18px]"><b className="font-semibold">Only visiting?</b> Join a morning class at 7:30 for ₹400.</p>
        </div>
      </section>

      <footer className="relative text-white">
        <div className="absolute inset-0"><Photo id="1731171060382-0ed37122ad60" alt="A person sitting quietly on river rocks" sizes="100vw" /></div>
        <div className="relative px-6 py-20 @3xl:px-12 @3xl:py-28" style={{ backgroundColor: `${c.ink}D9` }}>
          <p className="text-balance text-[38px] leading-tight @3xl:text-[60px]" style={head}>Come and sit with us first</p>
          <p className="mt-3 text-[18px]">{name}, {place}. Your phone number.</p>
          <button type="button" data-act="WhatsApp" className="mt-6 min-h-[56px] rounded-full px-8 text-[17px] font-semibold text-[#241503]" style={{ backgroundColor: c.accent }}>Message the school</button>
        </div>
      </footer>
    </div>
  );
}
