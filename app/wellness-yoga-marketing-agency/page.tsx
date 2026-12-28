import type { Metadata } from "next";
import { HIMALAYAN_YOGI_FILMS } from "@/lib/films";
import IndustryPage, { type Industry } from "@/components/site/IndustryPage";

const PAGE: Industry = {
  path: "/wellness-yoga-marketing-agency",
  description:
    "Websites, films, Instagram and ads for yoga schools, retreats, ashrams and wellness brands. A team in Rishikesh that has worked with Raga on the Ganges, Panchbhoot Yog and A Himalayan Yogi.",
  scene: "ganga",
  title: "Marketing for yoga and wellness brands",
  text: "For yoga schools, retreats, ashrams, healers and spiritual brands. We live and work beside the Ganga, so we know what your students are looking for when they come here.",
  work: [
    { href: "/recent-work/raga-rishikesh", image: "/film/raga-steps.webp", alt: "Three people meditating on stone steps beside the Ganga", name: "Raga on the Ganges", what: "Film and social media for a riverside resort in Rishikesh" },
    { href: "/recent-work/himalayan-yogi", image: "/home/campaign.webp", alt: "Poster for A Himalayan Yogi's Omkar Initiation in Rishikesh", name: "A Himalayan Yogi", what: "Films, reels and posters for a spiritual teacher" },
  ],
  films: [HIMALAYAN_YOGI_FILMS[0], HIMALAYAN_YOGI_FILMS[1]],
  services: {
    title: "What we do for you",
    text: "Choose one part or the whole journey, from the first reel to the first day of the course.",
    rows: [
      { name: "Website", what: "Courses, dates, teachers, rooms and prices, with a clear way to ask and book.", href: "/services/web-development" },
      { name: "Films and photos", what: "Real classes, real teachers and the real place, shot by our own team.", href: "/hotel-video-production-rishikesh" },
      { name: "Instagram and YouTube", what: "A month of reels and posts, planned with you and approved by you.", href: "/services/social-media-management" },
      { name: "Meta and Google ads", what: "Shown in the countries and cities your students come from.", href: "/services/social-media-marketing" },
      { name: "Follow-up", what: "Every question in one list in Sidpin CRM, with batches, fees and reminders.", href: "https://sidpin.com" },
    ],
  },
  advice: {
    title: "What students check before they pay",
    text: "You can put these four things right yourself, starting today.",
    items: [
      { title: "Who will teach them", text: "Show each teacher's face, training and years of practice. A photo of a sunrise does not answer this question." },
      { title: "Where they will sleep and eat", text: "Show the real room, the bathroom and one normal meal. People forgive a simple room. They do not forgive a surprise." },
      { title: "The dates, the price and what is included", text: "Put them together on one page. If a student has to ask for the price, many will ask the next school instead." },
      { title: "How fast you answer", text: "Students usually write to several schools. A clear reply in their first hour is worth more than another reel." },
    ],
  },
  questions: [
    { q: "Can you bring students from other countries?", a: "We can show your ads in the countries they come from, in English, and make it easy for them to ask and pay an advance. Nobody can honestly promise a number of students, so we do not." },
    { q: "Do you write health claims?", a: "No. We do not write that yoga or a treatment cures a disease. It breaks advertising rules and it costs you trust. We show your teaching, your place and your people instead." },
    { q: "Do you work outside Rishikesh?", a: "Yes. Websites, design and ads work from anywhere. For shoots outside Haridwar, Rishikesh and Dehradun we add travel and stay to the quote." },
    { q: "How long before we see enquiries?", a: "Ads can bring the first messages within weeks. Google search and Maps take months of steady work. We tell you each month where you stand." },
    { q: "Who owns the website, films and ad account?", a: "You do, once the work is paid for. That includes the logins." },
  ],
};

export const metadata: Metadata = {
  title: "Yoga and Wellness Marketing Agency, Rishikesh | Sidpin Digital",
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: { title: PAGE.title, description: PAGE.description, url: PAGE.path, images: ["/share.jpg"] },
};

export default function Page() {
  return <IndustryPage page={PAGE} />;
}
