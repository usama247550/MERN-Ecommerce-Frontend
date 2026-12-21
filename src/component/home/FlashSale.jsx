import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Product from "../Product";

const pad = (n) => String(n).padStart(2, "0");

const getEndOfDay = () => {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return end;
};

const FlashSale = ({ products = [] }) => {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, getEndOfDay().getTime() - Date.now());
      const totalSec = Math.floor(diff / 1000);
      setTimeLeft({
        h: Math.floor(totalSec / 3600),
        m: Math.floor((totalSec % 3600) / 60),
        s: totalSec % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="border-y border-border bg-gradient-to-r from-red-50 via-white to-red-50 py-12 sm:py-16">
      <div className="page-container">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-red-600">
              Deal of the day
            </span>
            <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
              Flash Sale
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Limited-time picks. Ends at midnight.
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {[
              { label: "Hrs", value: timeLeft.h },
              { label: "Min", value: timeLeft.m },
              { label: "Sec", value: timeLeft.s },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex min-w-[4rem] flex-col items-center rounded-xl bg-text-primary px-3 py-2 text-white shadow-md"
              >
                <span className="text-xl font-bold tabular-nums sm:text-2xl">
                  {pad(value)}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {products.map((product) => (
            <Product key={product._id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/products" className="btn-outline inline-flex">
            View all deals
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FlashSale;