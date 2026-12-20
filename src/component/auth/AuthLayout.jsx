import React from "react";
import { Link } from "react-router-dom";
import { FaLock, FaShippingFast, FaUndo } from "react-icons/fa";
import BrandLogo from "../BrandLogo";
import Footer from "../Footer";
import Navbar from "../Navbar";
import PageTitle from "../PageTitle";
import "../../css/Auth.css";

const perks = [
  { Icon: FaShippingFast, text: "Track orders in one place" },
  { Icon: FaUndo, text: "Helpful support when you need it" },
  { Icon: FaLock, text: "Secure sign-in & checkout" },
];

const AuthLayout = ({
  title,
  eyebrow,
  heading,
  subtitle,
  children,
  footer,
}) => (
  <>
    <PageTitle title={title} />
    <Navbar />
    <main className="auth-shell">
      <aside className="auth-shell__aside">
        <div className="auth-shell__aside-inner">
          <BrandLogo theme="light" className="auth-shell__logo" />
          <p className="auth-shell__eyebrow">ShopEasy account</p>
          <h2 className="auth-shell__tagline">Your shopping, simplified.</h2>
          <p className="auth-shell__lead">
            Sign in to manage orders, update your profile, and checkout faster
            next time.
          </p>
          <ul className="auth-shell__perks">
            {perks.map(({ Icon, text }) => (
              <li key={text}>
                <span className="auth-shell__perk-icon">
                  <Icon aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <div className="auth-shell__visual">
            <img src="/images/img2.jpg" alt="" loading="lazy" />
          </div>
          <p className="auth-shell__fine">
            New here?{" "}
            <Link to="/register" className="auth-shell__fine-link">
              Create a free account
            </Link>
          </p>
        </div>
      </aside>
      <section className="auth-shell__main">
        <div className="auth-card">
          <header className="auth-card__head">
            {eyebrow ? (
              <span className="auth-eyebrow">{eyebrow}</span>
            ) : null}
            <h1 className="auth-card__title">{heading}</h1>
            {subtitle ? (
              <p className="auth-card__subtitle">{subtitle}</p>
            ) : null}
          </header>
          {children}
          {footer ? <div className="auth-card__footer">{footer}</div> : null}
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default AuthLayout;