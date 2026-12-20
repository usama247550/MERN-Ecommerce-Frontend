import React, { useEffect } from "react";
import { HiUsers } from "react-icons/hi2";
import { FaShoppingCart, FaStar, FaCheckCircle } from "react-icons/fa";
import { FaCoins, FaCircleExclamation } from "react-icons/fa6";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
  adminProducts,
  getAllOrders,
  getAllUsers,
} from "../features/admin/adminSlice";
import AdminLayout from "../component/admin/AdminLayout";
import { formatMoney } from "../utils/formatMoney";

const AdminDashboard = () => {
  const { products, orders, users, totalAmount } = useSelector(
    (state) => state.admin
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(adminProducts());
    dispatch(getAllOrders());
    dispatch(getAllUsers());
  }, [dispatch]);

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const inStock = products.filter((p) => p.stock > 0).length;
  const totalReviews = products.reduce(
    (acc, product) => acc + (product.reviews?.length || 0),
    0
  );

  const stats = [
    {
      icon: MdOutlineProductionQuantityLimits,
      label: "Total products",
      value: totalProducts,
    },
    { icon: FaShoppingCart, label: "Total orders", value: totalOrders },
    { icon: FaStar, label: "Total reviews", value: totalReviews },
    {
      icon: FaCoins,
      label: "Total revenue",
      value: formatMoney(totalAmount),
    },
    {
      icon: FaCircleExclamation,
      label: "Out of stock",
      value: outOfStock,
    },
    { icon: FaCheckCircle, label: "In stock", value: inStock },
    { icon: HiUsers, label: "Total users", value: totalUsers },
  ];

  return (
    <AdminLayout
      pageTitle="Admin Dashboard"
      title="Dashboard"
      subtitle="Overview of your store performance and inventory."
    >
      <div className="admin-stats">
        {stats.map(({ icon: Icon, label, value }) => (
          <article key={label} className="admin-stat">
            <div className="admin-stat__icon">
              <Icon aria-hidden="true" />
            </div>
            <p className="admin-stat__label">{label}</p>
            <p className="admin-stat__value">{value}</p>
          </article>
        ))}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;