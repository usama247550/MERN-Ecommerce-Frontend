import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  getSingleUser,
  updateUserRole,
  removeSuccess,
  removeError,
} from "../features/admin/adminSlice";
import AdminLayout from "../component/admin/AdminLayout";

const UpdateUserRole = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, success, error, user } = useSelector(
    (state) => state.admin
  );
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    dispatch(getSingleUser(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (user) {
      setUserInfo({
        name: user.name || "",
        email: user.email || "",
        role: user.role || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (success) {
      toast.success("User role updated.");
      dispatch(removeSuccess());
      navigate("/userList");
    }
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, success, error, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo({ ...userInfo, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userInfo.role) return;
    dispatch(updateUserRole({ id, userRole: userInfo.role }));
  };

  return (
    <AdminLayout
      pageTitle="Update User Role"
      title="Update user role"
      subtitle={userInfo.email || "Assign admin or customer access."}
      loading={!user && loading}
      loadingVariant="form"
    >
      <section className="admin-panel">
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form__group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              readOnly
              value={userInfo.name}
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              readOnly
              value={userInfo.email}
            />
          </div>

          <div className="admin-form__group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              name="role"
              value={userInfo.role}
              onChange={handleChange}
              required
            >
              <option value="">Select role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="admin-btn" disabled={loading}>
            {loading ? "Saving…" : "Save role"}
          </button>
        </form>
      </section>
    </AdminLayout>
  );
};

export default UpdateUserRole;