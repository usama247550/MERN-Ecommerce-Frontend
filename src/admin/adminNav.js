import { MdAddBox, MdDashboard, MdOutlineProductionQuantityLimits } from "react-icons/md";
import { HiUsers } from "react-icons/hi2";
import { FaShoppingCart, FaStar } from "react-icons/fa";

export const ADMIN_NAV = [
  { to: "/admin/dashboard", label: "Dashboard", icon: MdDashboard, end: true },
  { to: "/ProductList", label: "Products", icon: MdOutlineProductionQuantityLimits },
  { to: "/CreateProduct", label: "Add product", icon: MdAddBox },
  { to: "/userList", label: "Users", icon: HiUsers },
  { to: "/admin/orders", label: "Orders", icon: FaShoppingCart },
  { to: "/admin/productReview", label: "Reviews", icon: FaStar },
];