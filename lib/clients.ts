export type ClientCard = { href: string; image: string; alt: string; name: string; what: string };

/** One picture and one line for each client we show. Say only what we really did. */
export const CLIENTS = {
  himalayanYogi: {
    href: "/recent-work/himalayan-yogi",
    image: "/film/omkar.webp",
    alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation",
    name: "A Himalayan Yogi",
    what: "Films, reels and posters for a spiritual teacher in Rishikesh, for events there and in London",
  },
  agFitness: {
    href: "/recent-work/ag-fitness",
    image: "/work/clients/ag-fitness.webp",
    alt: "Home page of the AG Fitness website, with a man lifting a barbell",
    name: "AG Fitness",
    what: "Website and social media for a gym",
  },
  potteryStudio: {
    href: "/recent-work/rishikesh-pottery-studio",
    image: "/work/clients/rishikesh-pottery-studio.webp",
    alt: "Two people shaping clay together on a potter's wheel",
    name: "Rishikesh Pottery Studio",
    what: "Brand guidelines, Instagram and the launch of a second studio",
  },
  panchbhootYatra: {
    href: "/recent-work/panchbhoot-yatra",
    image: "/work/clients/panchbhoot-yatra.webp",
    alt: "Home page of the Panchbhoot Yatra website, with a search for Char Dham trips",
    name: "Panchbhoot Yatra",
    what: "Travel website for Char Dham and Kumbh trips",
  },
  trimurti: {
    href: "/recent-work/trimurti-photography",
    image: "/work/clients/trimurti-photography.webp",
    alt: "A pink lehenga under a canopy of flowers, with the Trimurti logo",
    name: "Trimurti Photography",
    what: "Logo, website and social media for a wedding studio in Haridwar",
  },
  rudradharma: {
    href: "/case-studies/rudradharma-spiritual-ecommerce",
    image: "/work/sites/rudradharma.webp",
    alt: "Home page of the Rudradharma website",
    name: "Rudradharma",
    what: "Online store and Meta ads for a rudraksha house from 1953",
  },
  cameraMarket: {
    href: "/case-studies/camera-market-dehradun-photography-e-commerce",
    image: "/work/sites/camera-market.webp",
    alt: "Home page of the Camera Market Dehradun online store",
    name: "Camera Market Dehradun",
    what: "Online store and social media for a camera shop",
  },
  ritm: {
    href: "/case-studies/ritm-hospitality-institute-website",
    image: "/work/sites/ritm.webp",
    alt: "Home page of the Raboche Institute of Technology & Management website",
    name: "Raboche Institute of Technology & Management",
    what: "Website for a hospitality institute",
  },
  shriShyam: {
    href: "/case-studies/akhil-bhartiya-shri-shyam-akhada-parishad",
    image: "/work/sites/shri-shyam.webp",
    alt: "Home page of the Akhil Bhartiya Shri Shyam Akhada Parishad website",
    name: "Akhil Bhartiya Shri Shyam Akhada Parishad",
    what: "Website for a spiritual organisation in Haridwar",
  },
  dohabus: {
    href: "/case-studies/dohabus-qatar-tourism-platform",
    image: "/work/sites/dohabus.webp",
    alt: "Home page of the Dohabus website, with a yellow tour bus",
    name: "Dohabus",
    what: "Tour website for a sightseeing company in Doha, Qatar",
  },
  raga: {
    href: "/recent-work/raga-rishikesh",
    image: "/film/raga-steps.webp",
    alt: "Three people meditating on stone steps beside the Ganga",
    name: "Raga on the Ganges",
    what: "Film and social media for a riverside resort in Rishikesh",
  },
} satisfies Record<string, ClientCard>;
