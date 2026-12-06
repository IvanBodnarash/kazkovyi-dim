"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PortableText } from "next-sanity";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useTranslation } from "react-i18next";

import ModalPortal from "./ModalPortal";
import ImageWithSkeleton from "./ImageWithSkeleton";
import processGalleryImage from "@/app/utils/galleryImageProcessor";
import { portableTextNormalizer } from "@/app/utils/portableTextHelper";
import ServiceFullscreenImage from "./ServiceFullscreenImage";

export default function ServicesDetails({ data, onClose }) {
  const { t } = useTranslation();

  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const preloadedImages = useRef(new Map());

  // Generate optimized Sanity CDN URLs
  const galleryImages = useMemo(
    () =>
      (data.gallery ?? []).map((image) => ({
        ...image,
        thumbnailUrl: processGalleryImage(image, "thumbnail"),
        fullscreenUrl: processGalleryImage(image, "full"),
      })),
    [data.gallery],
  );

  const hasGallery = galleryImages.length > 0;
  const hasMultipleImages = galleryImages.length > 1;

  // Preload an image only once per modal session
  const preloadImage = useCallback((src) => {
    if (!src || preloadedImages.current.has(src)) return;

    const image = new window.Image();
    image.src = src;

    preloadedImages.current.set(src, image);
  }, []);

  // Preload the first 3 fullscreen images
  useEffect(() => {
    galleryImages.slice(0, 3).forEach((image) => preloadImage(image.fullscreenUrl));
  }, [galleryImages, preloadImage]);

  // Preload the current image and its neighbors
  useEffect(() => {
    if (selectedImageIndex === null || !hasGallery) return;

    const length = galleryImages.length;

    const previous = (selectedImageIndex - 1 + length) % length;

    const next = (selectedImageIndex + 1) % length;

    [selectedImageIndex, previous, next].forEach((index) => {
      preloadImage(galleryImages[index].fullscreenUrl);
    });
  }, [selectedImageIndex, galleryImages, hasGallery, preloadImage]);

  // Gallery navigation
  const openImage = (index) => {
    setSelectedImageIndex(index);
  };

  const closeImage = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();

    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();

    setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Keyboard navigation for fullscreen
  useEffect(() => {
    if (selectedImageIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeImage();
      }

      if (!hasMultipleImages) return;

      if (e.key === "ArrowRight") {
        setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length);
      }

      if (e.key === "ArrowLeft") {
        setSelectedImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, hasMultipleImages, galleryImages.length]);

  return (
    <ModalPortal>
      <>
        {/* Service modal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <div className="flex min-h-dvh items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="service-details-ticket bg-crema rounded-xl w-full max-w-6xl p-7 md:p-9"
            >
              {/* Title */}
              <div className="flex justify-between items-start gap-4">
                <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-ochre-500">{data.title}</h1>

                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="shrink-0 text-ochre-500 cursor-pointer hover:opacity-50 transition-opacity"
                >
                  <IoClose size={28} />
                </button>
              </div>

              <div className="service-details-divider my-5" />

              {/* Description */}
              <div className="text-ochre-500 text-sm md:text-base lg:text-lg">
                <PortableText
                  value={data.description}
                  components={{
                    block: portableTextNormalizer,
                    marks: {
                      link: ({ value, children }) => {
                        const target = value?.href?.startsWith("http") ? "_blank" : undefined;

                        return (
                          <a
                            href={value?.href}
                            target={target}
                            rel={target ? "noopener noreferrer" : undefined}
                            className="text-gray-600 underline hover:text-gray-500 transition-colors"
                          >
                            {children}
                          </a>
                        );
                      },
                    },
                  }}
                />
              </div>

              {/* Gallery */}
              {hasGallery && (
                <>
                  <div className="service-details-divider my-6" />

                  <h2 className="text-lg md:text-xl font-bold text-ochre-500 mb-4">{t("serviceMessages.gallery")}</h2>

                  <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3">
                    {galleryImages.map((image, index) => (
                      <button
                        key={image._key ?? index}
                        type="button"
                        onClick={() => openImage(index)}
                        onMouseEnter={() => preloadImage(image.fullscreenUrl)}
                        onFocus={() => preloadImage(image.fullscreenUrl)}
                        className="shrink-0 snap-start border border-ochre rounded-xl overflow-hidden cursor-pointer"
                      >
                        <ImageWithSkeleton
                          src={image.thumbnailUrl}
                          width={360}
                          height={360}
                          unoptimized
                          alt={image.alt || `${data.title} ${index + 1}`}
                          containerClassName="size-20 md:size-30"
                          className="block w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Fullscreen gallery */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeImage}
              className="fixed inset-0 z-60 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            >
              {/* Close */}
              <button
                type="button"
                aria-label="Close image"
                onClick={closeImage}
                className="absolute right-4 top-4 md:right-8 md:top-8 text-white z-20 cursor-pointer hover:opacity-60 transition-opacity"
              >
                <IoClose size={32} />
              </button>

              {/* Desktop previous arrow */}
              {hasMultipleImages && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={prevImage}
                  className="hidden lg:flex absolute left-8 text-white z-20 cursor-pointer hover:opacity-60 transition-opacity"
                >
                  <IoIosArrowBack size={40} />
                </button>
              )}

              {/* Fullscreen image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex flex-col items-center justify-center max-w-full"
              >
                <ServiceFullscreenImage
                  key={selectedImageIndex}
                  src={galleryImages[selectedImageIndex].fullscreenUrl}
                  alt={galleryImages[selectedImageIndex].alt || `${data.title} ${selectedImageIndex + 1}`}
                  dimensions={galleryImages[selectedImageIndex].dimensions}
                />

                {/* Mobile/tablet controls */}
                {hasMultipleImages && (
                  <div className="flex lg:hidden items-center justify-center gap-6 mt-4">
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={prevImage}
                      className="flex items-center justify-center size-10 rounded-full border border-white/70 text-white bg-black/20 active:scale-95 transition-transform"
                    >
                      <IoIosArrowBack size={24} />
                    </button>

                    <span className="text-white text-sm tabular-nums">
                      {selectedImageIndex + 1} / {galleryImages.length}
                    </span>

                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={nextImage}
                      className="flex items-center justify-center size-10 rounded-full border border-white/70 text-white bg-black/20 active:scale-95 transition-transform"
                    >
                      <IoIosArrowForward size={24} />
                    </button>
                  </div>
                )}

                {/* Desktop counter */}
                {hasMultipleImages && (
                  <div className="hidden lg:block absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm px-3 py-1 rounded-full tabular-nums">
                    {selectedImageIndex + 1} / {galleryImages.length}
                  </div>
                )}
              </motion.div>

              {/* Desktop next arrow */}
              {hasMultipleImages && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={nextImage}
                  className="hidden lg:flex absolute right-8 text-white z-20 cursor-pointer hover:opacity-60 transition-opacity"
                >
                  <IoIosArrowForward size={40} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </>
    </ModalPortal>
  );
}
