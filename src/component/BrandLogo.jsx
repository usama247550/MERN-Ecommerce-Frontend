import React from "react";
import { Link } from "react-router-dom";

/**
 * @param {"light" | "dark"} theme — light: white navbar; dark: footer / mobile drawer
 */
const BrandLogo = ({ theme = "light", className = "", onClick }) => {
  const shopWordClass = theme === "light" ? "text-slate-900" : "text-white";

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.02] ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-primary-600/40 transition-shadow duration-300 group-hover:shadow-primary-500/50">
        SE
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${shopWordClass}`}>
        Shop
        <span className="bg-gradient-to-r from-primary-600 to-teal-600 bg-clip-text text-transparent">
          Easy
        </span>
      </span>
    </Link>
  );
};

export default BrandLogo;