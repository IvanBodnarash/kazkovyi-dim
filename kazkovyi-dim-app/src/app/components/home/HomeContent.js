import MainHero from "../hero/MainHero";
import EventsWrapper from "../events/EventsWrapper";
import AboutUsWrapper from "../aboutUs/AboutUsWrapper";
import CharactersWrapper from "../characters/CharactersWrapper";
import ReviewsWrapper from "../reviews/ReviewsWrapper";
import ServicesWrapper from "../services/ServicesWrapper";
import FaqsWrapper from "../faqs/FaqsWrapper";
import Footer from "../footer/Footer";
import { AboutUsSvg, CharactersSvg, EventsSvg, FaqSvg, HeroSvg, ReviewsSvg, ServiceSvg } from "../ui/SvgElements";

export default function HomeContent() {
  return (
    <>
      <div className="w-full">
        <div
          id="home"
          className="bg-[url('/backgrounds/background.svg')] bg-contain bg-center items-center justify-center min-h-full xl:min-h-screen pt-8 pb-4 sm:p-20 gap-16"
        >
          <MainHero />
        </div>

        <HeroSvg />

        <div
          id="events"
          className="bg-[#9eb3c2] lg:bg-[url('/backgrounds/inst.png')] bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <EventsWrapper />
        </div>

        <EventsSvg />

        <div
          id="aboutUs"
          className="bg-[url('/backgrounds/about-us.png')] bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <AboutUsWrapper />
        </div>

        <AboutUsSvg />

        <div
          id="chars"
          className="bg-[#9eb3c2] lg:bg-[url('/backgrounds/chars.png')] bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <CharactersWrapper />
        </div>

        <CharactersSvg />

        <div
          id="reviews"
          className="bg-[url('/backgrounds/reviews.png')] bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <ReviewsWrapper />
        </div>

        <ReviewsSvg />

        <div
          id="services"
          className="bg-slate-400 bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <ServicesWrapper />
        </div>

        <ServiceSvg />

        <div
          id="faq"
          className="bg-crema bg-cover items-center justify-center min-h-full xl:min-h-screen pt-12 sm:p-14 gap-16"
        >
          <FaqsWrapper />
        </div>

        <FaqSvg />

        <Footer />
      </div>
    </>
  );
}
