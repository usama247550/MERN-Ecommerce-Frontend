import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  register,
  removeError,
  removeSuccess,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AuthLayout from "./auth/AuthLayout";
import { Button, FormGroup, Input, Label } from "../ui";

const Register = () => {
  const { loading, error, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [avatar, setAvater] = useState("");
  const [previewAvatar, setpreviewAvater] = useState("/images/avatar.jpeg");
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvater(reader.result);
          setpreviewAvater(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
    }
  };

  const { name, email, password } = userInfo;

  const handleSubmit = (e) => {
    e.preventDefault();
    const myData = new FormData();
    myData.set("name", name);
    myData.set("email", email);
    myData.set("password", password);
    myData.set("avatar", avatar);
    dispatch(register(myData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success("Account created. Please sign in.", { autoClose: 3000 });
      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [dispatch, navigate, success]);

  return (
    <AuthLayout
      title="Create Account | ShopEasy"
      eyebrow="Join ShopEasy"
      heading="Create account"
      subtitle="A few details to get you started — shopping takes less than a minute."
      footer={
        <p>
          Already have an account?{" "}
          <Link to="/login">Sign in here</Link>
        </p>
      }
    >
      <form
        className="auth-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <div className="auth-avatar">
          <img
            src={previewAvatar}
            alt="Profile preview"
            className="auth-avatar__image"
          />
          <span className="auth-avatar__label">Profile photo</span>
        </div>

        <FormGroup>
          <Label htmlFor="name">Full name</Label>
          <Input
            type="text"
            id="name"
            placeholder="Your name"
            required
            name="name"
            value={name}
            onChange={handleChange}
            autoComplete="name"
          />
        </FormGroup>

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
            placeholder="At least 6 characters"
            required
            name="password"
            value={password}
            onChange={handleChange}
            autoComplete="new-password"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="avatar">Upload photo</Label>
          <Input
            type="file"
            id="avatar"
            required
            name="avatar"
            onChange={handleChange}
            accept="image/*"
            className="auth-file__input"
          />
        </FormGroup>

        <Button
          type="submit"
          loading={loading}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default Register;