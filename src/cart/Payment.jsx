import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa";
import { toast } from "react-toastify";
import axiosInstance from "../config/axiosConfig.js";
import CheckoutLayout from "../component/checkout/CheckoutLayout";

const Payment = () => {
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("payment");
      if (!raw) {
        navigate("/order/confirm", { replace: true });
        return;
      }
      setPayment(JSON.parse(raw));
    } catch {
      navigate("/order/confirm", { replace: true });
    }
  }, [navigate]);

  const handlePayment = async () => {
    if (!payment?.total) return;
    setPaying(true);
    try {
      const res = await axiosInstance.post("/api/v1/create-payment-intent", {
        product: { name: "Order Payment", price: payment.total },
      });
      if (res.data.sessionId) {
        sessionStorage.setItem("sessionId", res.data.sessionId);
      }
      if (res.data.url) {
        window.location.href = res.data.url;
      } else {
        toast.error("Payment could not be started. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPaying(false);
    }
  };

  if (!payment) {
    return null;
  }

  return (
    <CheckoutLayout
      step={3}
      pageTitle="Payment | ShopEasy"
      title="Secure payment"
      subtitle="You will be redirected to our secure payment partner to complete your purchase."
    >
      <div className="checkout-card checkout-payment-card">
        <div className="checkout-payment-amount">
          <span className="checkout-payment-amount__label">Total due</span>
          <p className="checkout-payment-amount__value">
            PKR {Number(payment.total).toLocaleString()}
          </p>
        </div>
        <p className="checkout-payment-note">
          Includes tax and shipping from your order summary. Click below to pay
          safely with card via Stripe.
        </p>
        <div className="checkout-payment-actions">
          <Link
            to="/order/confirm"
            className="checkout-btn checkout-btn--ghost"
          >
            ← Back to review
          </Link>
          <button
            type="button"
            className="checkout-btn checkout-btn--primary"
            onClick={handlePayment}
            disabled={paying}
          >
            {paying ? "Redirecting…" : "Pay now"}
          </button>
        </div>
        <p className="checkout-payment-secure">
          <FaLock size={12} aria-hidden="true" />
          Encrypted checkout
        </p>
      </div>
    </CheckoutLayout>
  );
};

export default Payment;