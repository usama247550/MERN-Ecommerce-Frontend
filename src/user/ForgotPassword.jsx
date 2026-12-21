import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  forgotPassword,
  removeError,
  removeSuccess,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AuthLayout from "../component/auth/AuthLayout";
import { Button, FormGroup, Input, Label } from "../ui";

const ForgotPassword = () => {
  const { loading, error, success, message } = useSelector(
    (state) => state.user,
  );
  const dispatch = useDispatch();
  const [userEmail, setUserEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      forgotPassword({ email: userEmail.trim().toLowerCase() }),
    );
  };

  useEffect(() => {
    if (error) {
      toast.error(
        typeof error === "string" ? error : error?.message || "Request failed",
        { autoClose: 5000 },
      );
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success(message || "Reset link sent. Check your email.", {
        autoClose: 5000,
      });
      dispatch(removeSuccess());
      setUserEmail("");
    }
  }, [dispatch, success, message]);

  return (
    <AuthLayout
      title="Forgot Password | ShopEasy"
      eyebrow="Account recovery"
      heading="Forgot password?"
      subtitle="Enter your email and we'll send you a link to reset your password."
      footer={
        <p>
          Remember your password? <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="email">Email address</Label>
          <Input
            type="email"
            id="email"
            placeholder="you@example.com"
            required
            name="email"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            autoComplete="email"
          />
        </FormGroup>

        <Button
          type="submit"
          loading={loading}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Sending…" : "Send reset link"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;