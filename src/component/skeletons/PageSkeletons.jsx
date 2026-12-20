import React from "react";
import { Skeleton } from "../ui/Skeleton";
import HomeProductSkeleton from "../home/HomeProductSkeleton";

const LoadingLabel = () => (
  <p className="sr-only-loading" role="status">
    Loading
  </p>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <>
    <LoadingLabel />
    <HomeProductSkeleton count={count} />
  </>
);

export const HomePageSkeleton = () => (
  <div className="skeleton-page-pad">
    <LoadingLabel />
    <div className="page-container" style={{ marginBottom: "2rem" }}>
      <Skeleton
        style={{
          height: "clamp(12rem, 35vw, 22rem)",
          borderRadius: "1.25rem",
        }}
      />
    </div>
    <div className="page-container">
      <Skeleton
        style={{ height: "1rem", width: "8rem", marginBottom: "0.75rem" }}
      />
      <Skeleton
        style={{ height: "1.75rem", width: "14rem", marginBottom: "1.25rem" }}
      />
      <ProductGridSkeleton count={8} />
    </div>
    <div className="page-container" style={{ marginTop: "2.5rem" }}>
      <ProductGridSkeleton count={4} />
    </div>
  </div>
);

export const ProductsPageSkeleton = () => (
  <main className="products-page skeleton-page-pad">
    <LoadingLabel />
    <div className="page-container">
      <div
        className="products-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 14rem) minmax(0, 1fr)",
          gap: "1.5rem",
        }}
      >
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              style={{ height: "2.25rem", borderRadius: "0.5rem" }}
            />
          ))}
        </div>
        <div>
          <Skeleton
            style={{ height: "1rem", width: "40%", marginBottom: "1rem" }}
          />
          <ProductGridSkeleton count={8} />
        </div>
      </div>
    </div>
  </main>
);

export const ProductDetailSkeleton = () => (
  <main className="pdp-page skeleton-page-pad">
    <LoadingLabel />
    <div className="page-hero skeleton-hero">
      <div className="page-container">
        <Skeleton
          style={{ height: "0.75rem", width: "12rem", marginBottom: "0.75rem" }}
        />
        <Skeleton
          style={{
            height: "2rem",
            width: "min(20rem, 80%)",
            marginBottom: "0.5rem",
          }}
        />
        <Skeleton style={{ height: "0.875rem", width: "10rem" }} />
      </div>
    </div>
    <div className="page-container skeleton-pdp" style={{ marginTop: "1.5rem" }}>
      <div>
        <Skeleton style={{ aspectRatio: "1", borderRadius: "1rem" }} />
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              style={{ width: "4rem", height: "4rem", borderRadius: "0.5rem" }}
            />
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
        <Skeleton style={{ height: "2rem", width: "85%" }} />
        <Skeleton style={{ height: "1.25rem", width: "6rem" }} />
        <Skeleton style={{ height: "4rem", width: "100%" }} />
        <Skeleton
          style={{ height: "3rem", width: "10rem", marginTop: "0.5rem" }}
        />
        <Skeleton
          style={{ height: "2.75rem", width: "100%", maxWidth: "18rem" }}
        />
      </div>
    </div>
  </main>
);

export const CartPageSkeleton = () => (
  <main className="cart-page skeleton-page-pad">
    <LoadingLabel />
    <div className="page-hero skeleton-hero">
      <div className="page-container">
        <Skeleton
          style={{ height: "2rem", width: "14rem", marginBottom: "0.5rem" }}
        />
        <Skeleton
          style={{
            height: "0.875rem",
            width: "22rem",
            maxWidth: "100%",
          }}
        />
      </div>
    </div>
    <section
      className="page-container skeleton-cart-layout"
      style={{ marginTop: "1.5rem" }}
    >
      <div style={{ display: "grid", gap: "1rem" }}>
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "5rem 1fr",
              gap: "1rem",
              padding: "1rem",
              border: "1px solid #e2e8f0",
              borderRadius: "1rem",
              background: "#fff",
            }}
          >
            <Skeleton
              style={{ width: "5rem", height: "5rem", borderRadius: "0.5rem" }}
            />
            <div style={{ display: "grid", gap: "0.5rem" }}>
              <Skeleton style={{ height: "1rem", width: "70%" }} />
              <Skeleton style={{ height: "0.875rem", width: "40%" }} />
              <Skeleton style={{ height: "2rem", width: "8rem" }} />
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          padding: "1.25rem",
          border: "1px solid #e2e8f0",
          borderRadius: "1rem",
          background: "#fff",
          display: "grid",
          gap: "0.65rem",
        }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton
            key={i}
            style={{
              height: "0.875rem",
              width: i === 4 ? "60%" : "100%",
            }}
          />
        ))}
        <Skeleton
          style={{ height: "2.75rem", width: "100%", marginTop: "0.5rem" }}
        />
      </div>
    </section>
  </main>
);

export const OrderListSkeleton = () => (
  <div className="order-container skeleton-page-pad">
    <LoadingLabel />
    <Skeleton
      style={{ height: "1.75rem", width: "10rem", marginBottom: "1.25rem" }}
    />
    <div className="skeleton-table">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="skeleton-table__row">
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "1.25rem", borderRadius: "999px" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton
            style={{ height: "2rem", width: "2rem", borderRadius: "0.5rem" }}
          />
        </div>
      ))}
    </div>
  </div>
);

export const OrderDetailSkeleton = () => (
  <div className="order-detail-page skeleton-page-pad">
    <LoadingLabel />
    <Skeleton
      style={{
        height: "0.875rem",
        width: "min(24rem, 100%)",
        marginBottom: "1.25rem",
      }}
    />
    <div
      className="order-detail-layout"
      style={{ display: "grid", gap: "1rem" }}
    >
      <Skeleton style={{ minHeight: "12rem", borderRadius: "1rem" }} />
      <Skeleton style={{ minHeight: "14rem", borderRadius: "1rem" }} />
    </div>
  </div>
);

export const AccountProfileSkeleton = () => (
  <div className="skeleton-account-card">
    <LoadingLabel />
    <div className="skeleton-account-card__head">
      <Skeleton className="skeleton-avatar" />
      <div style={{ flex: 1, display: "grid", gap: "0.5rem" }}>
        <Skeleton style={{ height: "1.25rem", width: "10rem" }} />
        <Skeleton style={{ height: "0.875rem", width: "14rem" }} />
      </div>
    </div>
    {Array.from({ length: 4 }).map((_, i) => (
      <div
        key={i}
        style={{
          display: "grid",
          gridTemplateColumns: "6rem 1fr",
          gap: "1rem",
        }}
      >
        <Skeleton style={{ height: "0.75rem" }} />
        <Skeleton style={{ height: "0.75rem" }} />
      </div>
    ))}
    <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
      <Skeleton
        style={{ height: "2.5rem", width: "8rem", borderRadius: "0.65rem" }}
      />
      <Skeleton
        style={{ height: "2.5rem", width: "8rem", borderRadius: "0.65rem" }}
      />
    </div>
  </div>
);

export const CheckoutSuccessSkeleton = () => (
  <div
    className="page-container skeleton-page-pad"
    style={{ maxWidth: "32rem", margin: "0 auto" }}
  >
    <LoadingLabel />
    <Skeleton
      style={{
        height: "4rem",
        width: "4rem",
        borderRadius: "50%",
        margin: "0 auto 1rem",
      }}
    />
    <Skeleton
      style={{ height: "1.5rem", width: "70%", margin: "0 auto 0.75rem" }}
    />
    <Skeleton
      style={{ height: "1rem", width: "90%", margin: "0 auto 1.5rem" }}
    />
    <Skeleton style={{ height: "2.75rem", width: "100%", borderRadius: "0.65rem" }} />
  </div>
);

export const AuthCheckSkeleton = () => (
  <main className="skeleton-page-pad min-h-[60vh]">
    <LoadingLabel />
    <div
      className="page-container"
      style={{ maxWidth: "28rem", margin: "0 auto" }}
    >
      <Skeleton style={{ height: "2rem", width: "60%", marginBottom: "1rem" }} />
      <div className="skeleton-form">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="skeleton-form__field">
            <Skeleton style={{ height: "0.75rem", width: "5rem" }} />
            <Skeleton className="skeleton-form__input" />
          </div>
        ))}
        <Skeleton style={{ height: "2.75rem", borderRadius: "0.65rem" }} />
      </div>
    </div>
  </main>
);

export const AdminTableSkeleton = () => (
  <section className="admin-panel">
    <LoadingLabel />
    <Skeleton style={{ height: "1rem", width: "8rem", marginBottom: "1rem" }} />
    <div className="skeleton-admin-table skeleton-table">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="skeleton-table__row">
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "2.75rem", borderRadius: "0.45rem" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "0.75rem" }} />
          <Skeleton style={{ height: "2rem", width: "4rem" }} />
        </div>
      ))}
    </div>
  </section>
);

export const AdminFormSkeleton = () => (
  <section className="admin-panel">
    <LoadingLabel />
    <div className="skeleton-form">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="skeleton-form__field">
          <Skeleton style={{ height: "0.75rem", width: "6rem" }} />
          <Skeleton
            className={
              i === 2 ? "skeleton-form__textarea" : "skeleton-form__input"
            }
          />
        </div>
      ))}
      <Skeleton
        style={{ height: "2.75rem", width: "10rem", borderRadius: "0.65rem" }}
      />
    </div>
  </section>
);

export const AdminOrderSkeleton = () => (
  <div className="admin-order-grid">
    <LoadingLabel />
    <section className="admin-panel">
      <Skeleton style={{ minHeight: "6rem", borderRadius: "0.75rem" }} />
    </section>
    <AdminTableSkeleton />
    <section className="admin-panel">
      <Skeleton style={{ height: "1rem", width: "7rem", marginBottom: "1rem" }} />
      <Skeleton
        className="skeleton-form__input"
        style={{ maxWidth: "18rem" }}
      />
    </section>
  </div>
);

export const DefaultPageSkeleton = () => (
  <div className="skeleton-page-pad page-container">
    <LoadingLabel />
    <Skeleton style={{ height: "1.5rem", width: "40%", marginBottom: "1rem" }} />
    <Skeleton style={{ height: "12rem", borderRadius: "1rem" }} />
  </div>
);