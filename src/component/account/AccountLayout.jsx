import React from "react";
import Footer from "../Footer";
import Navbar from "../Navbar";
import PageHero from "../PageHero";
import PageTitle from "../PageTitle";
import "../../css/Account.css";

const AccountLayout = ({
  pageTitle,
  title,
  subtitle,
  current,
  trail = [],
  includeAccountCrumb = true,
  children,
}) => (
  <>
    <PageTitle title={pageTitle} />
    <Navbar />
    <main className="account-page">
      <PageHero
        trail={[
          ...(includeAccountCrumb ? [{ to: "/profile", label: "Account" }] : []),
          ...trail,
        ]}
        current={current}
        title={title}
        subtitle={subtitle}
      />
      <div className="page-container account-page__inner">{children}</div>
    </main>
    <Footer />
  </>
);

export default AccountLayout;