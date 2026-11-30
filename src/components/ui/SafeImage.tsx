"use client";

import Image, { ImageProps } from "next/image";
import React, { useState } from "react";

const FALLBACK_URL = "/images/404.jpg";

type SafeImageProps = ImageProps & {
  fallbackSrc?: string;
  priority?: boolean;
};

export function SafeImage({
  src,
  alt,
  fallbackSrc = FALLBACK_URL,
  onError,
  priority,
  loading,
  ...props
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<SafeImageProps["src"] | null>(null);
  const effectiveSrc = failedSrc === src ? fallbackSrc : src;

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (effectiveSrc !== fallbackSrc) setFailedSrc(src);
    onError?.(event);
  };

  const fetchPriority = priority ? "high" : undefined;
  const loadingMode = priority ? undefined : loading || "lazy";

  return (
    <Image
      {...props}
      src={effectiveSrc}
      alt={alt || "image"}
      onError={handleError}
      fetchPriority={fetchPriority}
      loading={loadingMode}
      unoptimized={props.unoptimized ?? false}
    />
  );
}
