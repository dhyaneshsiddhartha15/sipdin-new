export type Film = { id: string; image: string; alt: string; title: string; note: string };

/** Films we can show. `id` is the YouTube video on the client's own channel. */
export const RAGA_FILMS: Film[] = [
  { id: "5jEn7CBPMf0", image: "/film/raga-valley.webp", alt: "The Ganga running through a valley near Rishikesh", title: "Raga on the Ganges, resort film", note: "1 minute 9 seconds" },
  { id: "C_1qnbg2_0w", image: "/film/raga-steps.webp", alt: "Three people meditating on stone steps beside the Ganga", title: "Raga on the Ganges, rooms and gardens", note: "45 seconds" },
];

export const HIMALAYAN_YOGI_FILMS: Film[] = [
  { id: "saw0uWa_2zE", image: "/film/omkar.webp", alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation", title: "Omkar Initiation", note: "Film by Sidpin Digital for A Himalayan Yogi. 22 minutes 38 seconds" },
  { id: "RytCOWCePIw", image: "/film/neelkanth.webp", alt: "A Himalayan Yogi speaking to a group of hikers in a forest, with the title Neelkanth", title: "Neelkanth, conscious hiking", note: "Film by Sidpin Digital for A Himalayan Yogi. 51 minutes 9 seconds" },
];
