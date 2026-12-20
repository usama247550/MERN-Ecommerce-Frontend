import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineHome } from "react-icons/hi2";

const PageHero = ({ title, subtitle, current, trail = [] }) => (
  <header className="page-hero">
    <div className="page-container page-hero__inner">
      <nav className="page-breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="page-breadcrumb__link">
          <HiOutlineHome className="text-base" />
          Home
        </Link>
        {trail.map((item) => (
          <React.Fragment key={item.to}>
            <span className="page-breadcrumb__sep">/</span>
            <Link to={item.to} className="page-breadcrumb__link">
              {item.label}
            </Link>
          </React.Fragment>
        ))}
        <span className="page-breadcrumb__sep">/</span>
        <span className="page-breadcrumb__current">{current}</span>
      </nav>
      <h1 className="page-hero__title">{title}</h1>
      {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
    </div>
  </header>
);

export default PageHero;