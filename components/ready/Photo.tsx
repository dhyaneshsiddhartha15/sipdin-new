"use client";

/** Photo — a sample photo from Unsplash (free licence), asked for at exactly the size it is shown. */

import Image, { type ImageLoaderProps } from "next/image";

const fromUnsplash = ({ src, width, quality }: ImageLoaderProps) => `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality ?? 70}`;

export default function Photo({ id, alt, className = "", sizes = "(max-width: 768px) 100vw, 800px", eager = false }: { id: string; alt: string; className?: string; sizes?: string; eager?: boolean }) {
  return <Image loader={fromUnsplash} src={id} alt={alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} />;
}
