import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrder } from "../features/orders/orderSlice";
import Loader from "../component/Loader";
import { toast } from "react-toastify";
import { removeError, removeSuccess } from "../features/orders/orderSlice.js";
import { Link } from "react-router-dom";
import "../css/Order.css";
import { MdEditCalendar } from "react-icons/md";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import PageTitle from "../component/PageTitle.jsx";

const getApiMessage = (payload) =>
  payload?.message || payload?.Message || null;

const Order = () => {
  const { loading, error, success, orders } = useSelector(
    (state) => state.order,
  );
  const { isAuthenticated, loading: userLoading } = useSelector(
    (state) => state.user,
  );

  const dispatch = useDispatch();

  useEffect(() => {
    if (userLoading || !isAuthenticated) return;
    dispatch(getOrder());
  }, [dispatch, isAuthenticated, userLoading]);

  useEffect(() => {
    if (success) {
      dispatch(removeSuccess());
    }
  }, [dispatch, success]);

  useEffect(() => {
    if (!error) return;
    const message =
      typeof error === "string" ? error : getApiMessage(error) || error;
    if (message.toLowerCase().includes("invalid user")) {
      dispatch(removeError());
      return;
    }
    toast.error(message);
    dispatch(removeError());
  }, [dispatch, error]);

  const showLoader = userLoading || loading;

  return (
    <>
      <Navbar />
      {showLoader ? (
        <Loader variant="orders" />
      ) : (
        <>
          <PageTitle title="My Orders | ShopEasy" />
          <div className="order-container">
            <h2 className="order-title">My Orders</h2>
            <table className="order-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th>Total Price</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {orders && orders.length > 0 ? (
                  orders.map((order) => (
                    <tr key={order._id}>
                      <td>{order._id}</td>
                      <td>{order.orderItems?.length || 0}</td>
                      <td>
                        <span
                          className={`status ${
                            order.orderStatus === "Delivered"
                              ? "delivered"
                              : order.orderStatus === "Processing"
                                ? "processing"
                                : "pending"
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td>PKR {order.totalPrice?.toLocaleString()}</td>
                      <td>
                        <Link
                          to={`/orderDetails/${order._id}`}
                          className="view-btn"
                        >
                          <MdEditCalendar />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-orders">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      <Footer />
    </>
  );
};

export default Order;