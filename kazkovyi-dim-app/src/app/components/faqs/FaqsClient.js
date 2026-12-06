"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { IoChevronDown } from "react-icons/io5";
import { PortableText } from "next-sanity";

import ImageWithSkeleton from "../ui/ImageWithSkeleton";
import processImage from "@/app/utils/imageProcessor";

import { portableTextNormalizer } from "@/app/utils/portableTextHelper";

export default function FaqsClient({ faqs = [] }) {
  const { t, i18n } = useTranslation();

  const [activeFaq, setActiveFaq] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const currentLanguage = (i18n.resolvedLanguage || i18n.language || "es").split("-")[0].toUpperCase();

  const language = ["ES", "EN", "UK"].includes(currentLanguage) ? currentLanguage : "ES";

  const getFaqContent = (faq) => {
    const question = faq[`question${language}`]?.trim() || faq.questionES;

    const localizedDescription = faq[`description${language}`];

    const description =
      Array.isArray(localizedDescription) && localizedDescription.length > 0 ? localizedDescription : faq.descriptionES;

    return { question, description };
  };

  const toggleFaq = (id) => {
    setActiveFaq((prev) => (prev === id ? null : id));
  };

  const handleShowAllMobile = () => {
    if (showAllMobile) {
      setActiveFaq(null);
    }

    setShowAllMobile((prev) => !prev);
  };

  if (!faqs.length) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 md:px-6 lg:px-8 lg:pb-0">
      <div className="mt-14 font-calibri">
        {/* Section title */}
        <h2
          data-aos="fade-zoom-in"
          className="text-2xl md:text-3xl lg:text-4xl text-center lg:text-start font-bold text-ochre-500"
        >
          {t("categories.faq")}
        </h2>

        {/* FAQ list */}
        <div className="mt-4 md:mt-8 pl-4 flex flex-col gap-2">
          {faqs.map((faq, index) => {
            const { question, description } = getFaqContent(faq);

            const isOpen = activeFaq === faq._id;

            const hiddenOnMobile = index >= 5 && !showAllMobile;

            return (
              <div
                key={faq._id}
                data-aos="fade-up"
                data-aos-delay={Math.min(index, 5) * 70}
                data-aos-once="true"
                className={`overflow-hidden ${hiddenOnMobile ? "hidden lg:block" : ""}`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFaq(faq._id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq._id}`}
                  className="flex w-full items-center justify-between gap-5 py-4 text-left border-b-2 border-ochre-500/40 cursor-pointer"
                >
                  <h3 className="text-base md:text-lg lg:text-xl font-bold text-ochre-500">{question}</h3>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 text-ochre-500"
                  >
                    <IoChevronDown size={24} />
                  </motion.span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${faq._id}`}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pl-4">
                        <div className="text-base md:text-lg text-ochre-500 leading-relaxed">
                          {description?.length > 0 && (
                            <PortableText
                              value={description}
                              components={{
                                block: portableTextNormalizer,
                              }}
                            />
                          )}

                          {faq.image && (
                            <div className="mt-5">
                              <ImageWithSkeleton
                                src={processImage(faq.image)}
                                alt={question}
                                width={640}
                                height={420}
                                containerClassName="max-w-md"
                                className="w-full h-auto rounded-xl object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Mobile show more / less */}
        {faqs.length > 3 && (
          <div className="flex justify-center mt-8 lg:hidden">
            <button
              type="button"
              onClick={handleShowAllMobile}
              className="font-calibri text-ochre-500 border border-ochre-500 rounded-full px-6 py-2 cursor-pointer hover:bg-ochre hover:text-ochre transition-colors"
            >
              {showAllMobile ? t("buttons.showLessButton") : t("buttons.viewAllButton")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
