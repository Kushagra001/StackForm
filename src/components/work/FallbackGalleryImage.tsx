"use client";

import { useState } from "react";
import Image from "next/image";

interface FallbackGalleryImageProps {
  src: string;
  alt: string;
}

export function FallbackGalleryImage({ src, alt }: FallbackGalleryImageProps) {
  const [hidden, setHidden] = useState(false);

  if (hidden) return null;

  return (
    <div className="relative rounded-xl border border-sf-border overflow-hidden bg-sf-black-2 shadow-2xl">
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        unoptimized
        className="w-full h-auto object-contain"
        onError={() => setHidden(true)}
      />
    </div>
  );
}
