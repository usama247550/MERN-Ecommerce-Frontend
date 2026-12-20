import React from "react";
import Footer from "../Footer";
import Navbar from "../Navbar";
import PageTitle from "../PageTitle";
import ShippingPath from "../../cart/ShippingPath";
import "../../css/Checkout.css";

const CheckoutLayout = ({
  step,
  pageTitle,
  title,
  subtitle,
  children,
}) => (
  <>
    <PageTitle title={pageTitle} />
    <Navbar />
    <ShippingPath currentStep={step} />
    <main className="checkout-page">
      <div className="page-container checkout-page__inner">
        {(title || subtitle) && (
          <header className="checkout-head">
            {title ? <h1 className="checkout-head__title">{title}</h1> : null}
            {subtitle ? (
              <p className="checkout-head__subtitle">{subtitle}</p>
            ) : null}
          </header>
        )}
        {children}
      </div>
    </main>
    <Footer />
  </>
);

export default CheckoutLayout;