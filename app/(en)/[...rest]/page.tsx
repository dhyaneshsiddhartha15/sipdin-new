import { notFound } from "next/navigation";

/** Every address that is not a page shows app/(en)/not-found.tsx. */
export default function Nowhere() {
  notFound();
}
