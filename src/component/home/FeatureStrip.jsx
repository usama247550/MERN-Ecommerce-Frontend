import React from "react";
import { featureStripItems } from "../../data/homeMockData";
import AnimateOnScroll from "../ui/AnimateOnScroll";

const iconGradients = [
  "from-sky-500 to-blue-600 shadow-sky-500/30",
  "from-violet-500 to-indigo-600 shadow-violet-500/30",
  "from-amber-500 to-orange-600 shadow-amber-500/30",
  "from-emerald-500 to-teal-600 shadow-emerald-500/30",
  "from-rose-500 to-pink-600 shadow-rose-500/30",
];

const FeatureStrip = () => {
  return (
    <section className="relative mt-8 overflow-hidden border-y border-slate-200/80 bg-gradient-to-b from-white via-slate-50/80 to-white sm:mt-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.25) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="page-container relative pt-12 pb-10 sm:pt-14 sm:pb-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
          {featureStripItems.map(({ icon: Icon, title, description }, index) => (
            <AnimateOnScroll key={title} delay={index * 70}>
              <div className="group flex h-full flex-col items-center rounded-2xl border border-white/80 bg-white/90 px-3 py-5 text-center shadow-[0_4px_20px_rgb(15_23_42/0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-100 hover:shadow-[0_16px_40px_rgb(37_99_235/0.12)] sm:px-4 sm:py-6">
                <div
                  className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-14 sm:w-14 ${iconGradients[index % iconGradients.length]}`}
                >
                  <Icon className="text-xl sm:text-2xl" />
                </div>
                <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                  {description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;