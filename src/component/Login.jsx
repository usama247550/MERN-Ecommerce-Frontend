import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  removeError,
  removeSuccess,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AuthLayout from "./auth/AuthLayout";
import { Button, FormGroup, Input, Label } from "../ui";

const Login = () => {
  const { loading, error, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });

  const redirect = new URLSearchParams(location.search).get("redirect") || "/";

  const handleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      login({ email: email.trim().toLowerCase(), password }),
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
      toast.success("Login successfully", { autoClose: 3000 });
      dispatch(removeSuccess());
      navigate(redirect);
    }
  }, [dispatch, navigate, success, redirect]);

  const { email, password } = userInfo;

  return (
    <AuthLayout
      title="Sign In | ShopEasy"
      eyebrow="Welcome back"
      heading="Sign in"
      subtitle="Enter your email and password to access your account."
      footer={
        <>
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/register">Create one here</Link>
          </p>
          <p>
            <Link to="/password/forgot">Forgot your password?</Link>
          </p>
        </>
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
            value={email}
            onChange={handleChange}
            autoComplete="email"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="password">Password</Label>
          <Input
            type="password"
            id="password"
            placeholder="Your password"
            required
            name="password"
            value={password}
            onChange={handleChange}
            autoComplete="current-password"
          />
        </FormGroup>

        <Button
          type="submit"
          loading={loading}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Login;