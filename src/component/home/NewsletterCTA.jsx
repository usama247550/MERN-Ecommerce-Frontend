import React, { useState } from "react";
import { toast } from "react-toastify";
import { HiOutlineMail, HiOutlineSparkles } from "react-icons/hi";
import AnimateOnScroll from "../ui/AnimateOnScroll";

const NewsletterCTA = () => {
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    toast.success("Thanks for subscribing! We'll keep you updated.");
    setEmail("");
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="page-container">
        <AnimateOnScroll>
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-700/50 bg-gradient-to-br from-[#0f1f38] via-[#0c1a2e] to-[#081422] px-6 py-12 shadow-xl shadow-slate-900/20 sm:px-12 sm:py-16">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-primary-500 to-cyan-400" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary-500/20 blur-3xl animate-glow-pulse" />
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-teal-500/15 blur-3xl animate-glow-pulse"
              style={{ animationDelay: "1.5s" }}
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/30 bg-teal-500/10 backdrop-blur-md animate-float-gentle">
                <HiOutlineMail className="text-3xl text-teal-300" />
              </div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-200">
                <HiOutlineSparkles className="text-sm text-teal-300" />
                Exclusive deals inside
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Stay in the loop
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                New arrivals, flash sales, and member-only offers — straight to
                your inbox. No spam.
              </p>

              <form
                onSubmit={handleSubmit}
                className={`mx-auto mt-8 max-w-lg rounded-2xl border p-2 transition-all duration-300 sm:p-2.5 ${
                  focused
                    ? "border-primary-500/40 bg-slate-800/50 shadow-lg shadow-primary-500/10"
                    : "border-slate-600/50 bg-slate-800/30"
                } backdrop-blur-sm`}
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="you@email.com"
                    className="flex-1 rounded-xl border border-slate-600/50 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/25"
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="btn-shine shrink-0 rounded-xl bg-gradient-to-r from-primary-600 to-teal-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary-600/30 transition-all duration-300 hover:from-primary-500 hover:to-teal-500 hover:shadow-xl"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
              <p className="mt-4 text-xs text-slate-500">
                Join 10,000+ shoppers · Unsubscribe anytime
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default NewsletterCTA;