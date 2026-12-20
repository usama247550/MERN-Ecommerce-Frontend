import React from "react";
import { Link } from "react-router-dom";
import { categoryItems } from "../../data/homeMockData";
import AnimateOnScroll from "../ui/AnimateOnScroll";

const iconRings = [
  "from-sky-500 to-blue-600 shadow-sky-500/25",
  "from-violet-500 to-indigo-600 shadow-violet-500/25",
  "from-amber-500 to-orange-500 shadow-amber-500/25",
  "from-rose-500 to-pink-600 shadow-rose-500/25",
  "from-emerald-500 to-teal-600 shadow-emerald-500/25",
  "from-slate-600 to-slate-800 shadow-slate-600/25",
];

const CategorySection = ({ products = [] }) => {
  const getCategoryCount = (slug) =>
    products.filter((p) => p.category?.toLowerCase() === slug).length;

  return (
    <section className="bg-surface-muted py-10 sm:py-14 lg:py-16">
      <div className="page-container">
        <AnimateOnScroll>
        <div className="mb-8 text-center sm:mb-10 lg:mb-12">
          <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-primary-600">
            Browse by Category
          </span>
          <h2 className="text-2xl font-bold text-text-primary sm:text-3xl lg:text-4xl">
            Shop by Category
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
            Find exactly what you need across our most popular collections.
          </p>
        </div>
        </AnimateOnScroll>

        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-6 lg:gap-8 [&::-webkit-scrollbar]:hidden">
          {categoryItems.map(({ slug, name, icon: Icon }, index) => {
            const count = getCategoryCount(slug);
            const ring = iconRings[index % iconRings.length];

            return (
              <Link
                key={slug}
                to={`/products?category=${slug}`}
                className="group flex min-w-[7.5rem] shrink-0 snap-center flex-col items-center text-center sm:min-w-0"
              >
                <div className="relative mb-3">
                  <div
                    className={`flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-gradient-to-br shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl sm:h-20 sm:w-20 ${ring}`}
                  >
                    <Icon className="text-2xl text-white sm:text-3xl" />
                  </div>
                  <div className="absolute inset-0 rounded-full ring-2 ring-white ring-offset-2 ring-offset-surface-muted transition-all duration-300 group-hover:ring-primary-200" />
                  {count > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-bold text-primary-700 shadow-md ring-1 ring-slate-200">
                      {count}
                    </span>
                  )}
                </div>
                <span className="text-sm font-bold text-slate-800 transition-colors duration-300 group-hover:text-primary-600 sm:text-base">
                  {name}
                </span>
                <span className="mt-1 hidden text-xs text-slate-500 transition-colors group-hover:text-primary-600 sm:block">
                  Shop now →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;