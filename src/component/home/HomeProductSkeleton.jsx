import React from "react";
import { Skeleton } from "../ui/Skeleton";

const ProductSkeleton = () => (
  <div className="skeleton-product-card">
    <Skeleton className="skeleton-product-card__img" />
    <div className="skeleton-product-card__body">
      <Skeleton className="skeleton-line" style={{ width: "75%" }} />
      <Skeleton className="skeleton-line" style={{ width: "50%", height: "0.65rem" }} />
      <Skeleton className="skeleton-line" style={{ width: "35%", height: "0.9rem" }} />
      <Skeleton style={{ height: "2.25rem", borderRadius: "0.5rem" }} />
    </div>
  </div>
);

const HomeProductSkeleton = ({ count = 8 }) => (
  <div className="skeleton-product-grid">
    {Array.from({ length: count }).map((_, i) => (
      <ProductSkeleton key={i} />
    ))}
  </div>
);

export default HomeProductSkeleton;