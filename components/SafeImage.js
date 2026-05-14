"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

/**
 * next/image with optional fallback URLs if the primary fails to load.
 */
export function SafeImage({
  src,
  fallbacks = [],
  alt,
  className = "",
  sizes,
  fill,
  priority,
  ...rest
}) {
  const chain = [src, ...fallbacks].filter(Boolean);
  const [index, setIndex] = useState(0);
  const current = chain[Math.min(index, chain.length - 1)];

  const onError = useCallback(() => {
    setIndex((i) => {
      if (i >= chain.length - 1) return i;
      return i + 1;
    });
  }, [chain.length]);

  return (
    <Image
      src={current}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={onError}
      {...rest}
    />
  );
}
