import React, { useCallback, useEffect, useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

const SLIDES = [
  { src: "/images/img1.jpg", alt: "Trendy fashion — up to 50% off" },
  { src: "/images/img2.jpg", alt: "Online shopping — special offers" },
  { src: "/images/img3.jpg", alt: "New arrival gaming chair" },
];

const AUTO_PLAY_MS = 4500;

const Banner = () => {
  const [index, setIndex] = useState(0);
  const slideCount = SLIDES.length;

  const goToSlide = useCallback(
    (ind) => {
      setIndex(((ind % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const interval = setInterval(nextSlide, AUTO_PLAY_MS);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const navBtnClass =
    "absolute top-1/2 z-10 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/15 p-2.5 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-white/50 hover:bg-primary-600/80 sm:p-3";

  return (
    <section
      className="home-banner w-full bg-gradient-to-b from-primary-50 via-slate-50 to-white px-3 pb-4 pt-3 sm:px-4 sm:pb-6 sm:pt-4 lg:px-6"
      dir="ltr"
      aria-label="Promotional banner"
    >
      <div className="page-container !px-0 sm:!px-4 lg:!px-6">
        <div className="home-banner__frame relative overflow-hidden rounded-2xl shadow-xl shadow-primary-900/10 ring-1 ring-primary-200/70 sm:rounded-3xl">
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-tr from-primary-600/10 via-transparent to-teal-500/10" />

          <div className="relative h-[clamp(14rem,48vw,42rem)] w-full sm:h-[clamp(18rem,55vh,42rem)]">
            <div
              className="flex h-full w-full transition-transform duration-700 ease-in-out will-change-transform"
              style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
            >
              {SLIDES.map((slide, ind) => (
                <div
                  className="relative h-full w-full shrink-0 grow-0 basis-full"
                  key={slide.src}
                  aria-hidden={ind !== index}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="block h-full w-full object-cover object-center"
                    draggable={false}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/55 to-transparent sm:h-28" />
                  <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-slate-900/25 to-transparent sm:h-16" />
                </div>
              ))}
            </div>

            <button
              type="button"
              className={`left-2 sm:left-4 ${navBtnClass}`}
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <HiChevronLeft className="text-lg sm:text-xl" />
            </button>

            <button
              type="button"
              className={`right-2 sm:right-4 ${navBtnClass}`}
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <HiChevronRight className="text-lg sm:text-xl" />
            </button>

            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-5">
              {SLIDES.map((slide, ind) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Go to slide ${ind + 1}`}
                  aria-current={ind === index ? "true" : undefined}
                  onClick={() => goToSlide(ind)}
                  className={`rounded-full transition-all duration-300 ${
                    ind === index
                      ? "h-2 w-6 bg-gradient-to-r from-primary-400 to-teal-400 shadow-sm sm:h-2.5 sm:w-7"
                      : "h-2 w-2 bg-white/50 hover:bg-white/80 sm:h-2.5 sm:w-2.5"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;