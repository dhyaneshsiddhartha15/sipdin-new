import EnglishLayout, { metadata as english } from "./(en)/layout";
import NotFound, { metadata as page } from "./(en)/not-found";

export const metadata = { ...english, ...page };

/** An address that is no page at all. Under /ar, app/ar/[...rest] answers in Arabic. */
export default function GlobalNotFound() {
  return (
    <EnglishLayout>
      <NotFound />
    </EnglishLayout>
  );
}
