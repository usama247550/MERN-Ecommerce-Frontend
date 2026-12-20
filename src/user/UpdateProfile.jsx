import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  profileUpdate,
  removeError,
  removeSuccess,
} from "../features/user/userSlice.js";
import { toast } from "react-toastify";
import AccountLayout from "../component/account/AccountLayout";
import { FormGroup, Input, Label } from "../ui";

const UpdateProfile = () => {
  const { user, loading, error, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [avatar, setAvater] = useState("");
  const [previewAvatar, setpreviewAvater] = useState("/images/avatar.jpeg");
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    if (user) {
      setUserInfo({
        name: user.name,
        email: user.email,
      });
      setpreviewAvater(user.avatar?.url || "/images/avatar.jpeg");
    }
  }, [user]);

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
      setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
  };

  const { name, email } = userInfo;

  const handleSubmit = (e) => {
    e.preventDefault();
    const myData = new FormData();
    myData.set("name", name);
    myData.set("email", email);
    if (avatar) {
      myData.set("avatar", avatar);
    }
    dispatch(profileUpdate(myData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success("Profile updated successfully", { autoClose: 2000 });
      dispatch(removeSuccess());
      navigate("/profile");
    }
  }, [dispatch, navigate, success]);

  return (
    <AccountLayout
      pageTitle="Edit Profile | ShopEasy"
      title="Edit profile"
      subtitle="Update your name, email, or profile photo."
      current="Edit profile"
    >
      <div className="account-card account-card--form">
        <form className="account-form" onSubmit={handleSubmit}>
          <div className="account-form__avatar">
            <img src={previewAvatar} alt="Profile preview" />
            <span className="account-form__hint">Profile photo</span>
          </div>

          <FormGroup>
            <Label htmlFor="name">Full name</Label>
            <Input
              type="text"
              id="name"
              placeholder="Your name"
              name="name"
              value={name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email address</Label>
            <Input
              type="email"
              id="email"
              placeholder="you@example.com"
              name="email"
              value={email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="avatar">Change photo</Label>
            <Input
              type="file"
              id="avatar"
              name="avatar"
              onChange={handleChange}
              accept="image/*"
            />
          </FormGroup>

          <button
            type="submit"
            className="account-form__submit"
            disabled={loading}
          >
            {loading ? "Saving…" : "Save changes"}
          </button>
        </form>
        <Link to="/profile" className="account-back">
          ← Back to account
        </Link>
      </div>
    </AccountLayout>
  );
};

export default UpdateProfile;