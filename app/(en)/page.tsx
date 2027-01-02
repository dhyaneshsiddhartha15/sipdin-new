import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  alternates: bothLanguages("/"),
};

export default function Page() {
  return <HomePage />;
}
