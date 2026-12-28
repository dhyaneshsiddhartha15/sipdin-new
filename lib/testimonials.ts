/**
 * Client reviews for the service and pricing pages. They come from lib/reviews.ts,
 * which holds only public Google reviews.
 */

import { GOOGLE_REVIEWS } from "./reviews";

export { reviewInitials } from "./reviews";

export type ClientReview = { quote: string; name: string; role: string };

export const clientReviews: ClientReview[] = GOOGLE_REVIEWS.map(({ quote, name, about }) => ({ quote, name, role: about }));
