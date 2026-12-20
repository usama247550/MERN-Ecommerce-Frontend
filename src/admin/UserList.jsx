import React, { useEffect } from "react";
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  deleteUser,
  getAllUsers,
  removeError,
  removeMessage,
} from "../features/admin/adminSlice.js";
import AdminLayout from "../component/admin/AdminLayout";

const UserList = () => {
  const dispatch = useDispatch();
  const { users, error, message, loading } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const removeUser = (id) => {
    if (window.confirm("Delete this user? This cannot be undone.")) {
      dispatch(deleteUser({ id }));
    }
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(removeMessage());
      dispatch(getAllUsers());
    }
  }, [dispatch, message]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
  }, [dispatch, error]);

  return (
    <AdminLayout
      pageTitle="User List"
      title="Users"
      subtitle={`${users?.length ?? 0} registered account${
        users?.length === 1 ? "" : "s"
      }`}
      loading={loading}
    >
      <section className="admin-panel">
        {!users?.length ? (
          <p className="admin-empty">No users found.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td style={{ textTransform: "capitalize" }}>{user.role}</td>
                    <td>
                      <div className="admin-actions">
                        <Link
                          to={`/updateUserRole/${user._id}`}
                          className="admin-icon-btn"
                          title="Edit role"
                        >
                          <MdModeEditOutline />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn--danger"
                          onClick={() => removeUser(user._id)}
                          title="Delete user"
                        >
                          <MdDelete />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminLayout>
  );
};

export default UserList;