import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import AnimateOnScroll from "../ui/AnimateOnScroll";

const PromoBanner = ({ image = "/images/img2.jpg" }) => {
  return (
    <section className="py-12 sm:py-16">
      <div className="page-container">
        <AnimateOnScroll>
          <div className="mesh-gradient group relative overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-900/25 ring-1 ring-white/10">
            <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl animate-glow-pulse" />
            <div
              className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl animate-glow-pulse"
              style={{ animationDelay: "2s" }}
            />

            <div className="relative grid items-center lg:grid-cols-2">
              <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-400/30 bg-primary-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-200 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Limited Offer
                </span>
                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Upgrade Your
                  <span className="mt-1 block bg-gradient-to-r from-sky-300 via-white to-indigo-200 bg-clip-text text-transparent">
                    Everyday
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
                  Discover premium picks curated for modern living — quality,
                  style, and value in one place.
                </p>
                <Link
                  to="/products"
                  className="btn-shine group/btn mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-slate-900 shadow-lg shadow-black/20 transition-all duration-300 hover:gap-3 hover:bg-slate-50 hover:shadow-xl"
                >
                  Shop Collection
                  <HiArrowRight className="text-lg transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </div>

              <div className="relative hidden min-h-[300px] lg:block">
                <img
                  src={image}
                  alt="Promotional collection"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/50 to-transparent" />
                <div className="absolute bottom-8 right-8 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
                    New drops weekly
                  </p>
                  <p className="mt-1 text-2xl font-bold text-white">500+ Items</p>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default PromoBanner;