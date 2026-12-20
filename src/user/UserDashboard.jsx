import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { removeSuccess, userLogout } from "../features/user/userSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineChevronDown,
  HiOutlineClipboardDocumentList,
  HiOutlineCog6Tooth,
  HiOutlineShieldCheck,
  HiOutlineArrowRightOnRectangle,
} from "react-icons/hi2";
import "../css/UserDashboard.css";

const UserDashboard = ({ user }) => {
  const [showOptions, setShowOptions] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const closeMenu = () => setShowOptions(false);

  const toggleMenu = () => setShowOptions((open) => !open);

  useEffect(() => {
    if (!showOptions) return;

    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showOptions]);

  const runAndClose = (fn) => {
    closeMenu();
    fn();
  };

  const logout = () => {
    dispatch(userLogout())
      .unwrap()
      .then(() => {
        toast.success("Logged out successfully");
        dispatch(removeSuccess());
        navigate("/login");
      })
      .catch((error) => {
        toast.error(error?.message || "Logout failed");
      });
  };

  const menuItems = [
    {
      name: "My orders",
      icon: HiOutlineClipboardDocumentList,
      action: () => navigate("/user/order"),
    },
    {
      name: "Profile",
      icon: HiOutlineCog6Tooth,
      action: () => navigate("/profile"),
    },
  ];

  if (user?.role === "admin") {
    menuItems.unshift({
      name: "Admin dashboard",
      icon: HiOutlineShieldCheck,
      action: () => navigate("/admin/dashboard"),
    });
  }

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        type="button"
        className={`user-menu__trigger ${showOptions ? "is-open" : ""}`}
        onClick={toggleMenu}
        aria-expanded={showOptions}
        aria-haspopup="true"
        aria-label="Account menu"
      >
        <img
          src={user?.avatar?.url || "/images/avatar.png"}
          alt=""
          className="user-menu__avatar"
        />
        <span className="user-menu__name">{user?.name || "Account"}</span>
        <HiOutlineChevronDown className="user-menu__chevron" aria-hidden="true" />
      </button>

      {showOptions && (
        <div className="user-menu__panel" role="menu">
          <div className="user-menu__head">
            <p className="user-menu__head-name">{user?.name || "ShopEasy member"}</p>
            {user?.email ? (
              <p className="user-menu__head-email">{user.email}</p>
            ) : null}
          </div>
          <ul className="user-menu__list">
            {menuItems.map(({ name, icon: Icon, action }) => (
              <li key={name}>
                <button
                  type="button"
                  role="menuitem"
                  className="user-menu__item"
                  onClick={() => runAndClose(action)}
                >
                  <span className="user-menu__item-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {name}
                </button>
              </li>
            ))}
            <li aria-hidden="true">
              <div className="user-menu__divider" />
            </li>
            <li>
              <button
                type="button"
                role="menuitem"
                className="user-menu__item user-menu__item--danger"
                onClick={() => runAndClose(logout)}
              >
                <span className="user-menu__item-icon">
                  <HiOutlineArrowRightOnRectangle aria-hidden="true" />
                </span>
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;