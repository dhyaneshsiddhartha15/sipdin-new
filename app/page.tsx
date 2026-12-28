import type { Metadata } from "next";
import FilmHomePage from "@/components/home/FilmHomePage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return <FilmHomePage />;
}
