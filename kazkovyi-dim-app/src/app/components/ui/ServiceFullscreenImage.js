"use client";

import { useState } from "react";
import Image from "next/image";
import Loader from "./Loader";
import { useTranslation } from "react-i18next";

export default function ServiceFullscreenImage({ src, alt, dimensions }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const { t } = useTranslation();

  const width = dimensions?.width || 4;
  const height = dimensions?.height || 3;
  const ratio = width / height;

  return (
    <div
      className="relative"
      style={{
        width: `min(85vw, 64rem, ${ratio * 70}dvh)`,
        aspectRatio: `${width} / ${height}`,
      }}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-10">
            <Loader />
          </div>
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 85vw, 1024px"
        unoptimized
        loading="eager"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`object-contain transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      />

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center text-white/70 text-sm">
          {t("serviceMessages.imageUnavailable")}
        </div>
      )}
    </div>
  );
}
