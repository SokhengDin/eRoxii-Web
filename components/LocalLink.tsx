"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { useHref } from "@/lib/i18n";

// LocalLink: a site link that stays in the current language (/parking -> /en/parking in English).
export function LocalLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const to = useHref();
  return <Link href={href.startsWith("/") ? to(href) : href} {...rest} />;
}
