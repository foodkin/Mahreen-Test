"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

interface RemoteImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function RemoteImage({ src, alt, className }: RemoteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 text-center px-4"
        style={{ backgroundColor: "#f5f3ef", color: "#0c1b44" }}
      >
        <ImageOff size={22} style={{ color: "#cc0001" }} />
        <span className="text-xs font-medium leading-snug">
          Gambar gagal dimuat
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => {
        console.error(`Failed to load image: ${src}`);
        setFailed(true);
      }}
    />
  );
}
