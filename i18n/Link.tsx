import NextLink from "next/link";
import type { ComponentProps } from "react";
import { to } from "#i18n";

/** next/link that keeps the language: on an Arabic page "/about" leads to "/ar/about". */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  return <NextLink href={typeof href === "string" ? to(href) : href} {...rest} />;
}
