import React from "react";
import { Link, useLocation } from "react-router-dom";
import { HiOutlineHome } from "react-icons/hi2";
import Navbar from "../Navbar";
import Footer from "../Footer";
import PageTitle from "../PageTitle";
import { ADMIN_NAV } from "../../admin/adminNav";
import "../../css/Admin.css";
import {
  AdminFormSkeleton,
  AdminOrderSkeleton,
  AdminTableSkeleton,
} from "../skeletons/PageSkeletons";

const ADMIN_LOADING = {
  table: AdminTableSkeleton,
  form: AdminFormSkeleton,
  order: AdminOrderSkeleton,
};

const isNavActive = (pathname, to, end) => {
  if (end) return pathname === to;
  return pathname === to || pathname.startsWith(`${to}/`);
};

const AdminLayout = ({
  pageTitle,
  title,
  subtitle,
  children,
  loading = false,
  loadingVariant = "table",
}) => {
  const LoadingSkeleton =
    ADMIN_LOADING[loadingVariant] || AdminTableSkeleton;
  const { pathname } = useLocation();

  return (
    <>
      <PageTitle title={pageTitle} />
      <Navbar />
      <div className="admin-shell">
        <aside className="admin-sidebar" aria-label="Admin navigation">
          <div className="admin-sidebar__brand">
            <span className="admin-sidebar__logo">SE</span>
            <div>
              <p className="admin-sidebar__title">Admin</p>
              <p className="admin-sidebar__subtitle">ShopEasy control panel</p>
            </div>
          </div>
          <nav className="admin-nav">
            {ADMIN_NAV.map(({ to, label, icon: Icon, end }) => (
              <Link
                key={to}
                to={to}
                className={`admin-nav__link ${
                  isNavActive(pathname, to, end) ? "is-active" : ""
                }`}
              >
                <Icon className="admin-nav__icon" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
          <Link to="/" className="admin-sidebar__store">
            <HiOutlineHome aria-hidden="true" />
            Back to store
          </Link>
        </aside>
        <div className="admin-main">
          <header className="admin-page-head">
            <h1 className="admin-page-head__title">{title}</h1>
            {subtitle ? (
              <p className="admin-page-head__subtitle">{subtitle}</p>
            ) : null}
          </header>
          {loading ? <LoadingSkeleton /> : children}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminLayout;