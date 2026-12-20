import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdModeEditOutline, MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import {
  deleteOrder,
  getAllOrders,
  removeError,
  removeMessage,
} from "../features/admin/adminSlice";
import { toast } from "react-toastify";
import AdminLayout from "../component/admin/AdminLayout";
import { formatMoney } from "../utils/formatMoney";

const orderBadgeClass = (status) => {
  if (status === "Delivered") return "admin-badge admin-badge--delivered";
  if (status === "Processing") return "admin-badge admin-badge--processing";
  return "admin-badge admin-badge--pending";
};

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error, message } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  const removeOrder = (id) => {
    if (window.confirm("Delete this order? This cannot be undone.")) {
      dispatch(deleteOrder(id));
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
    if (message) {
      toast.success(message);
      dispatch(removeMessage());
      dispatch(getAllOrders());
    }
  }, [error, message, dispatch]);

  return (
    <AdminLayout
      pageTitle="Orders"
      title="Orders"
      subtitle={`${orders.length} order${orders.length === 1 ? "" : "s"}`}
      loading={loading}
    >
      <section className="admin-panel">
        {orders.length === 0 ? (
          <p className="admin-empty">No orders yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Order ID</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Items</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order._id}>
                    <td>{index + 1}</td>
                    <td className="admin-table__id" title={order._id}>
                      {order._id}
                    </td>
                    <td>
                      <span className={orderBadgeClass(order.orderStatus)}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td>{formatMoney(order.totalPrice)}</td>
                    <td>{order.orderItems?.length ?? 0}</td>
                    <td>
                      <div className="admin-actions">
                        <Link
                          to={`/admin/updateOrder/${order._id}`}
                          className="admin-icon-btn"
                          title="Update status"
                        >
                          <MdModeEditOutline />
                        </Link>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn--danger"
                          onClick={() => removeOrder(order._id)}
                          title="Delete order"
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

export default Orders;