import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../features/orders/orderSlice";
import { removeError, removeSuccess } from "../features/orders/orderSlice.js";
import { clearCart } from "../features/cart/cartSlice.js";
import Loader from "../component/Loader";
import { toast } from "react-toastify";
import "../css/Checkout.css";

const Success = () => {
  const [searchParams] = useSearchParams();
  const sessionIdFromUrl = searchParams.get("session_id");
  const reduxCart = useSelector((state) => state.cart.cartItems);
  const reduxShipping = useSelector((state) => state.cart.shippingDetails);

  const cartItems = useMemo(() => {
    if (reduxCart?.length) return reduxCart;
    try {
      return JSON.parse(sessionStorage.getItem("checkoutCart") || "[]");
    } catch {
      return [];
    }
  }, [reduxCart]);

  const shippingDetails = useMemo(() => {
    if (reduxShipping?.address) return reduxShipping;
    try {
      return JSON.parse(sessionStorage.getItem("checkoutShipping") || "{}");
    } catch {
      return {};
    }
  }, [reduxShipping]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, success, error, order } = useSelector((state) => state.order);
  const submittedRef = useRef(false);
  const [orderFailed, setOrderFailed] = useState(false);

  useEffect(() => {
    if (submittedRef.current) return;

    const paymentRaw = sessionStorage.getItem("payment");
    if (!paymentRaw) {
      toast.error("Order details missing. Please contact support with your payment receipt.");
      setOrderFailed(true);
      return;
    }

    let payment;
    try {
      payment = JSON.parse(paymentRaw);
    } catch {
      toast.error("Invalid order data. Please try again from your cart.");
      setOrderFailed(true);
      return;
    }

    if (!cartItems?.length) {
      toast.error("Your cart is empty — order cannot be created.");
      setOrderFailed(true);
      return;
    }

    const paymentSessionId =
      sessionIdFromUrl || sessionStorage.getItem("sessionId");
    if (!paymentSessionId) {
      toast.error("Payment session not found. Order was not saved.");
      setOrderFailed(true);
      return;
    }

    const requiredShip = [
      "address",
      "city",
      "state",
      "country",
      "number",
      "pinCode",
    ];
    const missing = requiredShip.filter((k) => !shippingDetails?.[k]);
    if (missing.length) {
      toast.error("Shipping details missing. Place the order again from checkout.");
      setOrderFailed(true);
      return;
    }

    submittedRef.current = true;

    const orderData = {
      shippingDetails: {
        country: String(shippingDetails.country),
        state: String(shippingDetails.state),
        city: String(shippingDetails.city),
        address: String(shippingDetails.address),
        number: String(shippingDetails.number),
        pinCode: String(shippingDetails.pinCode),
      },
      orderItems: cartItems.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        product: item.productId,
      })),
      paymentInfo: {
        id: paymentSessionId,
        status: "Paid",
      },
      itemsPrice: payment.subtotal,
      taxPrice: payment.tax,
      shippingPrice: payment.shipping,
      totalPrice: payment.total,
    };

    dispatch(createOrder(orderData));
  }, [
    cartItems,
    dispatch,
    sessionIdFromUrl,
    shippingDetails,
  ]);

  useEffect(() => {
    if (!success) return;

    toast.success("Order placed successfully");
    dispatch(removeSuccess());
    dispatch(clearCart());
    sessionStorage.removeItem("payment");
    sessionStorage.removeItem("sessionId");
    sessionStorage.removeItem("checkoutCart");
    sessionStorage.removeItem("checkoutShipping");

    const orderId = order?._id;
    navigate(orderId ? `/orderDetails/${orderId}` : "/user/order", {
      replace: true,
    });
  }, [dispatch, success, order, navigate]);

  useEffect(() => {
    if (error) {
      setOrderFailed(true);
      toast.error(error || "Order could not be created");
      dispatch(removeError());
    }
  }, [dispatch, error]);

  if (loading) {
    return (
      <>
        <Navbar />
        <Loader variant="checkout" />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div
        className="page-container"
        style={{
          minHeight: "50vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "3rem 1rem",
        }}
      >
        {!orderFailed && success ? (
          <>
            <h2 style={{ color: "#059669", fontWeight: 800 }}>Payment successful</h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem" }}>
              Your order has been placed. Thank you for shopping with ShopEasy.
            </p>
            <Link
              to="/user/order"
              className="checkout-btn checkout-btn--primary"
              style={{ marginTop: "1.5rem", textDecoration: "none" }}
            >
              View my orders
            </Link>
          </>
        ) : orderFailed ? (
          <>
            <h2 style={{ color: "#dc2626", fontWeight: 800 }}>Order not created</h2>
            <p style={{ color: "#64748b", marginTop: "0.5rem", maxWidth: "28rem" }}>
              Payment may have succeeded, but we could not save your order. Try again
              or contact support with your payment confirmation.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
              <Link to="/cart" className="checkout-btn checkout-btn--primary" style={{ textDecoration: "none" }}>
                Back to cart
              </Link>
              <Link to="/user/order" className="checkout-btn checkout-btn--ghost" style={{ textDecoration: "none" }}>
                My orders
              </Link>
            </div>
          </>
        ) : (
          <p style={{ color: "#64748b" }}>Processing your order…</p>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Success;