import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeError,
  removeSuccess,
  updatePassword,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AuthLayout from "../component/auth/AuthLayout";
import { Button, FormGroup, Input, Label } from "../ui";

const ResetPassword = () => {
  const { loading, error, success } = useSelector((state) => state.user);
  const { token } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const { newPassword, confirmPassword } = userInfo;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    dispatch(
      updatePassword({
        token,
        newPassword,
        confirmPassword,
      }),
    );
  };

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success("Password updated successfully", { autoClose: 3000 });
      dispatch(removeSuccess());
      navigate("/");
    }
  }, [dispatch, navigate, success]);

  return (
    <AuthLayout
      title="Reset Password | ShopEasy"
      eyebrow="New password"
      heading="Set a new password"
      subtitle="Choose a strong password you'll use to sign in."
      footer={
        <p>
          <Link to="/login">Return to sign in</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="password">New password</Label>
          <Input
            type="password"
            id="password"
            placeholder="At least 6 characters"
            required
            name="newPassword"
            value={newPassword}
            onChange={handleChange}
            autoComplete="new-password"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input
            type="password"
            id="confirm-password"
            placeholder="Repeat your password"
            required
            name="confirmPassword"
            value={confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
          />
        </FormGroup>

        <Button type="submit" loading={loading} disabled={loading} className="w-full">
          Reset password
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;