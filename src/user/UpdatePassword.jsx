import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeError,
  removeSuccess,
  resetPassword,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AccountLayout from "../component/account/AccountLayout";
import { FormGroup, Input, Label } from "../ui";

const UpdatePassword = () => {
  const { loading, error, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const { oldPassword, newPassword, confirmPassword } = userInfo;

  const handleSubmit = (e) => {
    e.preventDefault();
    const myData = new FormData();
    myData.set("oldPassword", oldPassword);
    myData.set("newPassword", newPassword);
    myData.set("confirmPassword", confirmPassword);
    dispatch(resetPassword(myData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success("Password updated. Please sign in again.", {
        autoClose: 3000,
      });
      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [dispatch, navigate, success]);

  return (
    <AccountLayout
      pageTitle="Change Password | ShopEasy"
      title="Change password"
      subtitle="Choose a new password to keep your account secure."
      current="Security"
    >
      <div className="account-card account-card--form">
        <form className="account-form" onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="old-password">Current password</Label>
            <Input
              type="password"
              id="old-password"
              placeholder="Your current password"
              required
              name="oldPassword"
              value={oldPassword}
              onChange={handleChange}
              autoComplete="current-password"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="new-password">New password</Label>
            <Input
              type="password"
              id="new-password"
              placeholder="At least 6 characters"
              required
              name="newPassword"
              value={newPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="confirm-password">Confirm new password</Label>
            <Input
              type="password"
              id="confirm-password"
              placeholder="Repeat new password"
              required
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />
          </FormGroup>

          <button
            type="submit"
            className="account-form__submit"
            disabled={loading}
          >
            {loading ? "Saving…" : "Save new password"}
          </button>
        </form>
        <Link to="/profile" className="account-back">
          ← Back to account
        </Link>
      </div>
    </AccountLayout>
  );
};

export default UpdatePassword;