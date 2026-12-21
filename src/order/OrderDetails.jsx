import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  orderDetail,
  removeError,
  removeSuccess,
} from "../features/orders/orderSlice";
import { toast } from "react-toastify";
import AccountLayout from "../component/account/AccountLayout";
import Loader from "../component/Loader";
import { formatProductName } from "../utils/formatProductName";
import "../css/Checkout.css";
import "../css/OrderDetails.css";

const formatMoney = (value) =>
  `PKR ${Number(value || 0).toLocaleString(undefined, {
    maximumFractionDigits: 0,
  })}`;

const formatDate = (paidAt) => {
  if (!paidAt) return "N/A";
  try {
    const d = new Date(paidAt);
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return String(paidAt).substring(0, 10);
  }
};

const statusClass = (status) => {
  if (status === "Delivered") return "order-detail-status--delivered";
  if (status === "Processing") return "order-detail-status--processing";
  return "order-detail-status--pending";
};

const OrderDetails = () => {
  const { loading, error, success, order } = useSelector(
    (state) => state.order,
  );
  const { id } = useParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (id) dispatch(orderDetail(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (success) dispatch(removeSuccess());
  }, [dispatch, success]);

  useEffect(() => {
    if (error) {
      const msg =
        typeof error === "string"
          ? error
          : error?.message || error?.Message || "Could not load order";
      toast.error(msg);
      dispatch(removeError());
    }
  }, [dispatch, error]);

  const ship = order?.shippingDetails;
  const addressLine = [ship?.address, ship?.city, ship?.state, ship?.country]
    .filter(Boolean)
    .join(", ");

  return (
    <AccountLayout
      pageTitle="Order Details | ShopEasy"
      title="Order details"
      subtitle="Shipping, items, and payment summary for this order."
      current="Order"
      trail={[{ to: "/user/order", label: "Orders" }]}
    >
      <div className="order-detail-page">
        <div className="order-detail-page__inner">
          {loading || !order?._id ? (
            <Loader variant="orderDetail" />
          ) : (
            <>
              <p className="order-detail-id">
                Order ID: <code>{order._id}</code>
              </p>
              <div className="order-detail-layout">
                <div>
                  <section className="checkout-panel">
                    <h2 className="checkout-panel__title">Shipping</h2>
                    <dl className="checkout-ship-grid">
                      <div className="checkout-ship-row">
                        <dt>Phone</dt>
                        <dd>{ship?.number || "N/A"}</dd>
                      </div>
                      <div className="checkout-ship-row">
                        <dt>Address</dt>
                        <dd>{addressLine || "N/A"}</dd>
                      </div>
                      <div className="checkout-ship-row">
                        <dt>Postal code</dt>
                        <dd>{ship?.pinCode || "N/A"}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="checkout-panel checkout-panel--spaced">
                    <h2 className="checkout-panel__title">Items</h2>
                    <div className="order-detail-items">
                      <table className="order-detail-table">
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Product</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.orderItems?.map((item) => (
                            <tr key={item._id || item.product}>
                              <td>
                                <img
                                  src={item.image}
                                  alt=""
                                  className="order-detail-table__thumb"
                                  loading="lazy"
                                />
                              </td>
                              <td className="order-detail-table__product">
                                {formatProductName(item.name)}
                              </td>
                              <td>{formatMoney(item.price)}</td>
                              <td>{item.quantity}</td>
                              <td>
                                {formatMoney(item.price * item.quantity)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </div>

                <aside className="checkout-panel order-detail-summary-sticky">
                  <h2 className="checkout-panel__title">Summary</h2>
                  <div className="order-detail-meta">
                    <div className="order-detail-meta__row">
                      <span>Status</span>
                      <span>
                        <span
                          className={`order-detail-status ${statusClass(order.orderStatus)}`}
                        >
                          {order.orderStatus}
                        </span>
                      </span>
                    </div>
                    <div className="order-detail-meta__row">
                      <span>Payment</span>
                      <span>
                        <span
                          className={`order-detail-status ${
                            order.paymentInfo?.status === "Paid"
                              ? "order-detail-status--paid"
                              : "order-detail-status--unpaid"
                          }`}
                        >
                          {order.paymentInfo?.status || "N/A"}
                        </span>
                      </span>
                    </div>
                    <div className="order-detail-meta__row">
                      <span>Paid on</span>
                      <span>{formatDate(order.paidAt)}</span>
                    </div>
                    <div className="order-detail-meta__row">
                      <span>Subtotal</span>
                      <span>{formatMoney(order.itemsPrice)}</span>
                    </div>
                    <div className="order-detail-meta__row">
                      <span>Shipping</span>
                      <span>
                        {order.shippingPrice === 0
                          ? "Free"
                          : formatMoney(order.shippingPrice)}
                      </span>
                    </div>
                    <div className="order-detail-meta__row">
                      <span>Tax (5%)</span>
                      <span>{formatMoney(order.taxPrice)}</span>
                    </div>
                    <div className="order-detail-meta__row order-detail-meta__row--total">
                      <span>Total</span>
                      <span className="order-detail-meta__grand">
                        {formatMoney(order.totalPrice)}
                      </span>
                    </div>
                  </div>
                </aside>
              </div>
              <Link to="/user/order" className="order-detail-back">
                ← Back to my orders
              </Link>
            </>
          )}
        </div>
      </div>
    </AccountLayout>
  );
};

export default OrderDetails;