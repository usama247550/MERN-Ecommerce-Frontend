import React from "react";
import { Link } from "react-router-dom";
import { promoCards } from "../../data/homeMockData";

const PromoCards = () => {
  return (
    <section className="bg-surface-muted py-10 sm:py-12">
      <div className="page-container">
        <div className="grid gap-5 md:grid-cols-2">
          {promoCards.map(
            ({ id, badge, title, description, link, image, accent }) => (
              <Link
                key={id}
                to={link}
                className="group relative overflow-hidden rounded-2xl shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
                <img
                  src={image}
                  alt=""
                  className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-30 transition-opacity group-hover:opacity-40"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="relative z-10 p-6 sm:p-8">
                  <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    {badge}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-white/90">
                    {description}
                  </p>
                  <span className="mt-5 inline-flex items-center text-sm font-semibold text-white underline-offset-4 group-hover:underline">
                    Shop now →
                  </span>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default PromoCards;