import React from "react";
import { brands } from "../../data/homeMockData";
import AnimateOnScroll from "../ui/AnimateOnScroll";

const BrandStrip = () => {
  const marqueeItems = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-slate-50 py-12 sm:py-14">
      <div className="page-container">
        <AnimateOnScroll>
          <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Brands we trust
          </p>
        </AnimateOnScroll>

        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent sm:w-24" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent sm:w-24" />

          <div className="flex w-max animate-marquee gap-4 sm:gap-5">
            {marqueeItems.map(({ name, color }, i) => (
              <div
                key={`${name}-${i}`}
                className="flex shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-8 py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  borderColor: `${color}22`,
                }}
              >
                <span
                  className="whitespace-nowrap text-lg font-bold tracking-tight transition-all duration-300 sm:text-xl"
                  style={{ color }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStrip;