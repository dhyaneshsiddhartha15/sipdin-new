/**
 * Client work used as proof across the site: home, service pages and case studies.
 * Only work we really did. Say what it was in a few plain words.
 */

export type WorkItem = { image: string; alt: string; name: string; what: string; href?: string };
export type FilmItem = { id: string; image: string; alt: string; name: string; what: string; href: string };

export const WORK = {
  rudradharma: { image: "/work/home/rudradharma.webp", alt: "Home page of the Rudradharma website", name: "Rudradharma", what: "Online store and ads", href: "/case-studies/rudradharma-spiritual-ecommerce" },
  pottery: { image: "/clients/rishikesh-pottery-studio.webp", alt: "Two people shaping clay together on a potter's wheel", name: "Rishikesh Pottery Studio", what: "Brand and Instagram", href: "/case-studies/rishikesh-pottery-studio-brand" },
  dohabus: { image: "/work/home/dohabus.webp", alt: "Home page of the Dohabus website, with a yellow tour bus", name: "Dohabus, Qatar", what: "Tour website", href: "/case-studies/dohabus-qatar-tourism-platform" },
  agFitness: { image: "/work/home/ag-fitness.webp", alt: "Home page of the AG Fitness website, with a man lifting a barbell", name: "AG Fitness", what: "Website and social media", href: "/case-studies/ag-fitness-gym-website" },
  panchbhootYatra: { image: "/clients/panchbhoot-yatra.webp", alt: "Home page of the Panchbhoot Yatra website, with a search for Char Dham trips", name: "Panchbhoot Yatra", what: "Travel website", href: "/case-studies/panchbhoot-yatra-travel-website" },
  cameraMarket: { image: "/work/home/camera-market-dehradun.webp", alt: "Home page of the Camera Market Dehradun online store", name: "Camera Market Dehradun", what: "Online store", href: "/case-studies/camera-market-dehradun-photography-e-commerce" },
  wafeeq: { image: "/work/home/wafeeq.webp", alt: "Home page of Wafeeq, with the words Learn Sign Languages", name: "Wafeeq", what: "Sign language learning platform in Arabic and English", href: "/case-studies/wafeeq-inclusive-digital-learning" },
  solbit: { image: "/work/home/solbit.webp", alt: "The SOLBiT CRM website on a laptop", name: "SOLBiT CRM", what: "One system for sales, messages and follow-ups", href: "/case-studies/solbit-crm-ai-business-os" },
  ritm: { image: "/work/home/ritm.webp", alt: "Home page of the RITM hospitality institute, with the words Hospitality is your career", name: "RITM", what: "Institute website in English and Hindi", href: "/case-studies/ritm-hospitality-institute-website" },
  shriShyam: { image: "/work/home/shri-shyam.webp", alt: "Home page of the Shri Shyam Akhada Parishad website at sunset", name: "Shri Shyam Akhada Parishad", what: "Website for a spiritual trust", href: "/case-studies/akhil-bhartiya-shri-shyam-akhada-parishad" },
  rescue: { image: "/work/rescue/home.webp", alt: "Home page of the Rescue by Anuj website, with Anuj holding a dog in front of green hills", name: "Rescue by Anuj", what: "Animal rescue website, run from Sidpin CRM", href: "/case-studies/rescue-by-anuj-animal-rescue-website" },
  trimurti: { image: "/work/home/trimurti-photography.webp", alt: "A pink bridal lehenga hanging under flowers, from the Trimurti Photography website", name: "Trimurti Photography", what: "Logo and website", href: "/case-studies/trimurti-photography-wedding-website" },
  dharohar: { image: "/work/home/dharohar.webp", alt: "The Dharohar Dhaagon Ki logo, made from a Hindi letter, a needle and thread", name: "Dharohar Dhaagon Ki", what: "Logo and brand identity", href: "/case-studies/dharohar-dhaagon-ki-brand-identity" },
} satisfies Record<string, WorkItem>;

export type WorkKey = keyof typeof WORK;

export const FILMS: FilmItem[] = [
  { id: "saw0uWa_2zE", image: "/clients/a-himalayan-yogi.webp", alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation", name: "A Himalayan Yogi", what: "Films, reels and posters for a spiritual teacher in Rishikesh", href: "/recent-work/himalayan-yogi" },
  { id: "5jEn7CBPMf0", image: "/work/home/raga-on-the-ganges-film.webp", alt: "The Ganga running through a valley near Rishikesh", name: "Raga on the Ganges", what: "Film and social media for a riverside resort", href: "/recent-work/raga-rishikesh" },
];
