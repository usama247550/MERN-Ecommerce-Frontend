import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaArrowRight,
  FaHeadset,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import PageTitle from "../component/PageTitle";
import PageHero from "../component/PageHero";
import AnimateOnScroll from "../component/ui/AnimateOnScroll";
import "../css/Contact.css";

const contactDetails = [
  {
    icon: MdEmail,
    title: "Email Support",
    value: "support@shopeasy.com",
    href: "mailto:support@shopeasy.com",
    detail: "For questions and assistance",
  },
  {
    icon: FaPhoneAlt,
    title: "Phone Support",
    value: "+92 123 456 7890",
    href: "tel:+921234567890",
    detail: "Speak with the ShopEasy team",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Our Location",
    value: "123 Commerce Street, Karachi, Pakistan",
    detail: "Karachi, Pakistan",
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in name, email, and message.");
      return;
    }
    toast.success("Thanks! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <PageTitle title="Contact Us | ShopEasy" />
      <Navbar />
      <PageHero
        current="Contact"
        title="Get in Touch"
        subtitle="We'd love to hear from you. Reach out for questions, orders, or support — our team is here to help."
      />
      <main className="contact-page">
        <section className="page-container contact-content">
          <div className="contact-info-grid">
            {contactDetails.map(
              ({ icon: Icon, title, value, href, detail }, i) => (
                <AnimateOnScroll key={title} delay={i * 60}>
                  <article className="contact-info-card">
                    <span className="contact-info-card__icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <h2>{title}</h2>
                      {href ? (
                        <a href={href}>{value}</a>
                      ) : (
                        <p className="contact-info-card__value">{value}</p>
                      )}
                      <p className="contact-info-card__detail">{detail}</p>
                    </div>
                  </article>
                </AnimateOnScroll>
              ),
            )}
          </div>

          <div className="contact-main-grid">
            <AnimateOnScroll>
              <section
                className="contact-form-card"
                aria-labelledby="contact-form-heading"
              >
                <div className="contact-form-card__heading">
                  <span className="contact-eyebrow">Send us a message</span>
                  <h2 id="contact-form-heading">How can we help?</h2>
                  <p>
                    Fill in the details below and we&apos;ll be glad to hear from
                    you.
                  </p>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form__row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="What can we help you with?"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us a little more..."
                      rows="5"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                  <button className="contact-submit" type="submit">
                    Send Message <FaArrowRight aria-hidden="true" />
                  </button>
                </form>
              </section>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <aside className="contact-support">
                <span className="contact-support__icon">
                  <FaHeadset aria-hidden="true" />
                </span>
                <span className="contact-eyebrow">Customer support</span>
                <h2>Need help with a product or order?</h2>
                <p>
                  Whether you&apos;re browsing or checking on an order, we&apos;re
                  here to help make your ShopEasy experience straightforward.
                </p>
                <div className="contact-support__links">
                  <Link to="/products">
                    Explore products <FaArrowRight aria-hidden="true" />
                  </Link>
                  <Link to="/user/order">
                    View your orders <FaArrowRight aria-hidden="true" />
                  </Link>
                </div>
                <div className="contact-support__accent" aria-hidden="true" />
              </aside>
            </AnimateOnScroll>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;