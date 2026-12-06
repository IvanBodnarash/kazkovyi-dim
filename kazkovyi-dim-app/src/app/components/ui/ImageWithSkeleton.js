
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Loader from "./Loader";

export default function ImageWithSkeleton({
  src,
  alt,
  width,
  height,
  className = "",
  containerClassName = "",
  unoptimized = false,
  loading = "lazy",
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${containerClassName}`}
    >
      <AnimatePresence>
        {!isLoaded && !hasError && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gray-200/80 animate-pulse" />

            <div className="relative z-10 size-10">
              <Loader />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {hasError ? (
        <div className="flex h-full w-full items-center justify-center bg-gray-200/80 p-3 text-center text-sm text-gray-500">
          {alt}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="h-full w-full"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized={unoptimized}
            loading={loading}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={className}
          />
        </motion.div>
      )}
    </div>
  );
}
