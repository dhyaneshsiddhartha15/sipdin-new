/**
 * Google reviews of Sidpin Digital. One place for the number, the link and the quotes.
 *
 * Checked on 29 December 2026: 5.0 from 39 reviews. Update REVIEW_COUNT when it changes.
 * Every quote is copied from a public Google review, word for word. Never add one that is not there.
 */

export const REVIEW_COUNT = 39;
export const REVIEW_RATING = "5.0";
export const REVIEWS_URL = "https://www.google.com/maps?cid=10862341030747598363";

export type GoogleReview = { quote: string; name: string; about: string };

export const GOOGLE_REVIEWS: GoogleReview[] = [
  { quote: "Their team has handled everything professionally.", name: "Camera Market Dehradun", about: "Website and social media" },
  { quote: "They helped us launch our skincare product online.", name: "Siddharth Lilymin", about: "Product launch and ads" },
  { quote: "Their work gave a professional look to our borewell business.", name: "Subhash Kashyap", about: "Design and branding" },
  { quote: "From planning to final production, everything was handled smoothly.", name: "Tech Digiaansh", about: "Video production" },
  { quote: "I have taken a service of website and they made it perfect.", name: "Deepak Bhatt", about: "Website" },
  { quote: "The pictures added a professional and aesthetic touch to my page.", name: "Pallavi Barmola", about: "Product photos" },
];

/** First letters for the round badge. */
export function reviewInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}
