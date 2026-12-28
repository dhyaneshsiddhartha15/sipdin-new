/** The team, as shown on the homepage and the About page. */
export type Person = {
  name: string;
  role: string;
  /** Photo in /public/team, for example "/team/gautam.webp". Leave out until there is one. */
  photo?: string;
};

export const FOUNDERS: Person[] = [
  { name: "Gautam", role: "Marketing and ads" },
  { name: "Preeti", role: "Social media and operations" },
  { name: "Anand Siddhartha", role: "Films and creative direction" },
];

/** People besides the founders. */
export const TEAM_SIZE = 12;

/** What the team of 12 covers. */
export const TEAM_WORK = [
  { title: "Camera and video editing", text: "Films, reels, photos and drone work" },
  { title: "Websites and apps", text: "Design, code, launch and care" },
  { title: "Design and social media", text: "Posters, posts and the monthly calendar" },
  { title: "Ads, SEO and sales", text: "Meta, Google, Maps and reports" },
];

/** Add each person here once they agree to be shown, with a name, role and photo. */
export const TEAM: Person[] = [];
