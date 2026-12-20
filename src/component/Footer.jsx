import React from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
} from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const quickLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/about-us", label: "About Us" },
    { to: "/contact-Us", label: "Contact" },
  ];

  const serviceLinks = [
    { to: "/user/order", label: "My Orders" },
    { to: "/products", label: "Shop" },
    { to: "/contact-Us", label: "Support" },
    { to: "/login", label: "Account" },
  ];

  const socialLinks = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaLinkedin, label: "LinkedIn" },
    { icon: FaYoutube, label: "YouTube" },
    { icon: FaGithub, label: "GitHub" },
  ];

  const columnTitleClass = "footer-col-title";

  return (
    <footer className="site-footer relative mt-auto w-full overflow-hidden bg-gradient-to-b from-[#0c1a2e] via-[#081422] to-[#050d18] text-slate-200">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-primary-500 to-cyan-400" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="pointer-events-none absolute -right-32 top-20 h-64 w-64 rounded-full bg-teal-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-48 w-48 rounded-full bg-primary-600/10 blur-3xl" />

      <div className="page-container relative py-12 sm:py-14 lg:py-16">
        <div className="grid items-start gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <BrandLogo theme="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Your trusted destination for quality products at great prices.
              Shop smarter with ShopEasy.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/50 hover:bg-teal-600 hover:text-white hover:shadow-lg hover:shadow-teal-600/25"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className={`${columnTitleClass} !text-white`}>
              <span className="h-4 w-1 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-primary-500" aria-hidden />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group inline-flex text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <span className="mr-0 w-0 overflow-hidden text-teal-400 opacity-0 transition-all duration-300 group-hover:mr-2 group-hover:w-3 group-hover:opacity-100">
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`${columnTitleClass} !text-white`}>
              <span className="h-4 w-1 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-primary-500" aria-hidden />
              Customer Service
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group inline-flex text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <span className="mr-0 w-0 overflow-hidden text-teal-400 opacity-0 transition-all duration-300 group-hover:mr-2 group-hover:w-3 group-hover:opacity-100">
                      →
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={`${columnTitleClass} !text-white`}>
              <span className="h-4 w-1 shrink-0 rounded-full bg-gradient-to-b from-sky-400 to-primary-500" aria-hidden />
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-primary-500/20">
                <MdLocationOn className="mt-0.5 shrink-0 text-lg text-teal-400" />
                <span>123 Commerce Street, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-primary-500/20">
                <FaPhoneAlt className="shrink-0 text-sm text-teal-400" />
                <span>+92 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-primary-500/20">
                <MdEmail className="shrink-0 text-lg text-teal-400" />
                <span>support@shopeasy.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-black/20">
        <div className="page-container flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} ShopEasy. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-slate-500 transition-colors duration-300 hover:text-teal-400"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-500 transition-colors duration-300 hover:text-teal-400"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;