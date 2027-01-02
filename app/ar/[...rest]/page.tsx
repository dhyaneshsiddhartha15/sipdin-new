import { notFound } from "next/navigation";

/** Every address that is not a page shows app/ar/not-found.tsx. */
export default function Nowhere() {
  notFound();
}
