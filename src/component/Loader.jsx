import React from "react";
import {
  AccountProfileSkeleton,
  AdminFormSkeleton,
  AdminOrderSkeleton,
  AdminTableSkeleton,
  AuthCheckSkeleton,
  CartPageSkeleton,
  CheckoutSuccessSkeleton,
  DefaultPageSkeleton,
  HomePageSkeleton,
  OrderDetailSkeleton,
  OrderListSkeleton,
  ProductDetailSkeleton,
  ProductsPageSkeleton,
} from "./skeletons/PageSkeletons";
import "../css/Skeleton.css";

const SKELETON_BY_VARIANT = {
  home: HomePageSkeleton,
  products: ProductsPageSkeleton,
  product: ProductDetailSkeleton,
  cart: CartPageSkeleton,
  orders: OrderListSkeleton,
  orderDetail: OrderDetailSkeleton,
  account: AccountProfileSkeleton,
  checkout: CheckoutSuccessSkeleton,
  auth: AuthCheckSkeleton,
  adminTable: AdminTableSkeleton,
  adminForm: AdminFormSkeleton,
  adminOrder: AdminOrderSkeleton,
  default: DefaultPageSkeleton,
};

/**
 * @deprecated Prefer importing a page skeleton directly from `./skeletons/PageSkeletons`.
 * `Loader` remains as a variant router (skeleton, not spinner).
 */
const Loader = ({ variant = "default" }) => {
  const SkeletonView = SKELETON_BY_VARIANT[variant] || DefaultPageSkeleton;
  return <SkeletonView />;
};

export default Loader;