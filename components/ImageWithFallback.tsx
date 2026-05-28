"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface Props extends Omit<ImageProps, "onError"> {
  fallbackSrc: string;
}

export default function ImageWithFallback({ fallbackSrc, src, ...props }: Props) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <Image
      {...props}
      src={imgSrc}
      onError={() => setImgSrc(fallbackSrc)}
    />
  );
}
