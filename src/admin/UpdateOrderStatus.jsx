import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { orderDetail } from "../features/orders/orderSlice";
import {
  removeError,
  removeMessage,
  updateOrderStatus,
} from "../features/admin/adminSlice";
import { toast } from "react-toastify";
import AdminLayout from "../component/admin/AdminLayout";
import { formatProductName } from "../utils/formatProductName";
import { formatMoney } from "../utils/formatMoney";

const UpdateOrderStatus = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { order, loading: orderLoading } = useSelector((state) => state.order);
  const { error, message, loading } = useSelector((state) => state.admin);
  const [selectStatus, setSelectStatus] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (id) dispatch(orderDetail(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (order?.orderStatus) setSelectStatus(order.orderStatus);
  }, [order?.orderStatus]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectStatus) {
      dispatch(updateOrderStatus({ id, status: selectStatus }));
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeError());
    }
    if (message) {
      dispatch(removeMessage());
      toast.success("Order status updated.");
      navigate("/admin/orders");
    }
  }, [dispatch, error, message, navigate]);

  const shipping = order?.shippingDetails;

  return (
    <AdminLayout
      pageTitle="Update Order Status"
      title="Order details"
      subtitle={order?._id ? `Order ${order._id}` : "Loading order…"}
      loading={orderLoading && !order?._id}
      loadingVariant="order"
    >
      <div className="admin-order-grid">
        <section className="admin-panel">
          <h2 className="admin-panel__title">Customer & payment</h2>
          <dl className="admin-dl">
            <div>
              <dt>Shipping address</dt>
              <dd>
                {[shipping?.address, shipping?.city, shipping?.country]
                  .filter(Boolean)
                  .join(", ") || "N/A"}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{shipping?.number || "N/A"}</dd>
            </div>
            <div>
              <dt>Pin code</dt>
              <dd>{shipping?.pinCode || "N/A"}</dd>
            </div>
            <div>
              <dt>Order status</dt>
              <dd>{order?.orderStatus || "N/A"}</dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>{order?.paymentInfo?.status || "N/A"}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>{formatMoney(order?.totalPrice)}</dd>
            </div>
          </dl>
        </section>

        <section className="admin-panel">
          <h2 className="admin-panel__title">Line items</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {order?.orderItems?.map((item, ind) => (
                  <tr key={ind}>
                    <td>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="admin-table__thumb"
                      />
                    </td>
                    <td>{formatProductName(item.name)}</td>
                    <td>{item.quantity}</td>
                    <td>{formatMoney(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-panel">
          <h2 className="admin-panel__title">Update status</h2>
          <form
            className="admin-form admin-form--inline"
            onSubmit={handleSubmit}
          >
            <div className="admin-form__group">
              <label htmlFor="status">New status</label>
              <select
                id="status"
                value={selectStatus}
                onChange={(e) => setSelectStatus(e.target.value)}
                required
              >
                <option value="">Select status</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="On The Way">On The Way</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
            <button type="submit" className="admin-btn" disabled={loading}>
              {loading ? "Updating…" : "Update status"}
            </button>
          </form>
        </section>
      </div>
    </AdminLayout>
  );
};

export default UpdateOrderStatus;