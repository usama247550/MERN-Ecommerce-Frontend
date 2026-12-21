import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineKey, HiOutlineShoppingBag } from "react-icons/hi2";
import { useSelector } from "react-redux";
import Loader from "../component/Loader";
import AccountLayout from "../component/account/AccountLayout";

const formatJoined = (createdAt) => {
  if (!createdAt) return "N/A";
  try {
    return new Date(createdAt).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return String(createdAt).substring(0, 10);
  }
};

const UserProfile = () => {
  const { user, loading } = useSelector((state) => state.user);

  if (loading && !user) {
    return (
      <AccountLayout
        pageTitle="My Profile | ShopEasy"
        title="My account"
        subtitle=""
        current="Profile"
        includeAccountCrumb={false}
      >
        <Loader variant="account" />
      </AccountLayout>
    );
  }

  const initial = (user?.name || "U").charAt(0).toUpperCase();

  return (
    <AccountLayout
      pageTitle="My Profile | ShopEasy"
      title="My account"
      subtitle="Manage your profile, orders, and security settings."
      current="Profile"
      includeAccountCrumb={false}
    >
      <div className="account-card">
        <h2 className="sr-only">Profile</h2>
        <div className="account-profile__avatar-wrap">
          <img
            src={user?.avatar?.url || "/images/avatar.jpeg"}
            alt=""
            className="account-profile__avatar"
          />
          <span className="account-profile__badge" aria-hidden="true">
            {initial}
          </span>
        </div>
        <p className="account-profile__name">{user?.name}</p>
        <p className="account-profile__email">{user?.email}</p>
        <span className="account-profile__meta">
          Joined {formatJoined(user?.createdAt)}
        </span>
        <Link to="/profile/update" className="account-profile__edit">
          Edit profile
        </Link>

        <div className="account-actions">
          <Link to="/user/order" className="account-action">
            <span className="account-action__icon">
              <HiOutlineShoppingBag aria-hidden="true" />
            </span>
            My orders
          </Link>
          <Link to="/password/update" className="account-action">
            <span className="account-action__icon">
              <HiOutlineKey aria-hidden="true" />
            </span>
            Change password
          </Link>
        </div>
      </div>
    </AccountLayout>
  );
};

export default UserProfile;