import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBoxOpen,
  FaRegSmile,
  FaShieldAlt,
  FaTags,
} from "react-icons/fa";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import PageTitle from "../component/PageTitle";
import PageHero from "../component/PageHero";
import AnimateOnScroll from "../component/ui/AnimateOnScroll";
import "../css/About.css";

const benefits = [
  {
    icon: FaBoxOpen,
    title: "Quality Products",
    description:
      "Explore a considered selection of products for your everyday needs.",
  },
  {
    icon: FaTags,
    title: "Affordable Prices",
    description:
      "Find great value across the products you need, all in one place.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Shopping",
    description:
      "Shop with confidence through a straightforward, secure experience.",
  },
  {
    icon: FaRegSmile,
    title: "Customer Satisfaction",
    description:
      "We aim to make every step of your shopping experience simple and helpful.",
  },
];

const About = () => (
  <>
    <PageTitle title="About Us | ShopEasy" />
    <Navbar />
    <PageHero
      current="About Us"
      title="About ShopEasy"
      subtitle="Shopping for what you need should feel easy — useful products, clear choices, and a convenient online experience in one place."
    />
    <main className="about-page">
      <section className="about-intro">
        <div className="page-container about-intro__layout">
          <AnimateOnScroll>
            <div className="about-intro__copy">
              <span className="about-eyebrow">A better way to shop</span>
              <h2>Everything you need, one trusted store.</h2>
              <p>
                ShopEasy brings useful products, clear choices, and smooth
                checkout together so you can shop with confidence.
              </p>
              <Link to="/products" className="about-button">
                Explore products <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="about-intro__visual" aria-hidden>
              <img src="/images/img2.jpg" alt="" />
              <div className="about-intro__badge">
                <FaBoxOpen />
                <span>Curated for you</span>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="about-story">
        <div className="page-container about-story__layout">
          <AnimateOnScroll>
            <div className="about-story__visual">
              <img src="/images/img3.jpg" alt="ShopEasy online shopping" />
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={80}>
            <div className="about-story__copy">
              <span className="about-eyebrow">Our story</span>
              <h2>Thoughtful shopping, made simple.</h2>
              <p>
                ShopEasy is built around a simple idea: finding everyday
                products online can be convenient, clear, and enjoyable.
              </p>
              <p>
                From discovering something new to completing your order, we
                focus on keeping the experience straightforward at every step.
              </p>
              <Link to="/products" className="about-text-link">
                Browse the collection <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="about-purpose">
        <div className="page-container">
          <AnimateOnScroll>
            <div className="about-section-heading">
              <span className="about-eyebrow">What guides us</span>
              <h2>Our mission and vision</h2>
              <p>A clear purpose for every part of your shopping experience.</p>
            </div>
          </AnimateOnScroll>
          <div className="about-purpose__grid">
            <AnimateOnScroll delay={60}>
              <article className="about-purpose-card">
                <span className="about-purpose-card__icon">
                  <FaBoxOpen aria-hidden="true" />
                </span>
                <span className="about-purpose-card__label">Our mission</span>
                <h3>Quality within reach.</h3>
                <p>Deliver quality products at affordable prices.</p>
              </article>
            </AnimateOnScroll>
            <AnimateOnScroll delay={120}>
              <article className="about-purpose-card about-purpose-card--navy">
                <span className="about-purpose-card__icon">
                  <FaArrowRight aria-hidden="true" />
                </span>
                <span className="about-purpose-card__label">Our vision</span>
                <h3>A destination you can trust.</h3>
                <p>Become a trusted and convenient online shopping destination.</p>
              </article>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="about-benefits">
        <div className="page-container">
          <AnimateOnScroll>
            <div className="about-section-heading">
              <span className="about-eyebrow">The ShopEasy difference</span>
              <h2>Why choose us</h2>
              <p>Everything you need for a smoother way to shop.</p>
            </div>
          </AnimateOnScroll>
          <div className="about-benefits__grid">
            {benefits.map(({ icon: Icon, title, description }, i) => (
              <AnimateOnScroll key={title} delay={i * 70}>
                <article className="about-benefit-card">
                  <span className="about-benefit-card__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="page-container">
          <AnimateOnScroll>
            <div className="about-cta__panel">
              <div>
                <span className="about-eyebrow about-eyebrow--light">
                  Your next find is waiting
                </span>
                <h2>Make shopping the easy part.</h2>
                <p>Explore the ShopEasy collection and find what you need.</p>
              </div>
              <Link to="/products" className="about-button about-button--light">
                Start exploring <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;