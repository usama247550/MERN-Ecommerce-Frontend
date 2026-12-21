import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CheckoutLayout from "../component/checkout/CheckoutLayout";
import { formatProductName } from "../utils/formatProductName";

const OrderConfirm = () => {
  const navigate = useNavigate();
  const { shippingDetails, cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.user);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.05;
  const shipping = subtotal < 1000 ? 0 : 500;
  const total = subtotal + tax + shipping;

  const handleProceed = () => {
    sessionStorage.setItem(
      "payment",
      JSON.stringify({ subtotal, tax, shipping, total }),
    );
    sessionStorage.setItem(
      "checkoutShipping",
      JSON.stringify(shippingDetails),
    );
    sessionStorage.setItem("checkoutCart", JSON.stringify(cartItems));
    navigate("/payment");
  };

  const addressLine = [
    shippingDetails?.address,
    shippingDetails?.city,
    shippingDetails?.state,
    shippingDetails?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <CheckoutLayout
      step={2}
      pageTitle="Confirm Order | ShopEasy"
      title="Review your order"
      subtitle="Check shipping details and items before proceeding to payment."
    >
      <div className="checkout-confirm-layout">
        <div className="checkout-confirm-main" aria-label="Order details">
          <section className="checkout-panel">
            <h2 className="checkout-panel__title">Shipping details</h2>
            <dl className="checkout-ship-grid">
              <div className="checkout-ship-row">
                <dt>Name</dt>
                <dd>{user?.name || "N/A"}</dd>
              </div>
              <div className="checkout-ship-row">
                <dt>Phone</dt>
                <dd>{shippingDetails?.number || "N/A"}</dd>
              </div>
              <div className="checkout-ship-row">
                <dt>Address</dt>
                <dd>{addressLine || "N/A"}</dd>
              </div>
              <div className="checkout-ship-row">
                <dt>Postal code</dt>
                <dd>{shippingDetails?.pinCode || "N/A"}</dd>
              </div>
            </dl>
            <p className="checkout-panel__footer">
              <Link to="/shipping" className="checkout-btn checkout-btn--ghost">
                Edit shipping
              </Link>
            </p>
          </section>

          <section className="checkout-panel">
            <h2 className="checkout-panel__title">Cart items</h2>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <article className="checkout-item" key={item.productId}>
                  <img
                    src={item.image}
                    alt=""
                    className="checkout-item__thumb"
                  />
                  <div>
                    <p className="checkout-item__name">
                      {formatProductName(item.name)}
                    </p>
                    <p className="checkout-item__meta">
                      PKR {item.price.toLocaleString()} × {item.quantity}
                    </p>
                  </div>
                  <p className="checkout-item__total">
                    PKR {(item.price * item.quantity).toLocaleString()}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="checkout-panel checkout-summary-sticky">
          <h2 className="checkout-panel__title">Order summary</h2>
          <div className="checkout-totals">
            <div className="checkout-totals__row">
              <span>Subtotal</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="checkout-totals__row">
              <span>Tax (5%)</span>
              <span>PKR {Math.round(tax).toLocaleString()}</span>
            </div>
            <div className="checkout-totals__row">
              <span>Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="checkout-totals__free">Free</span>
                ) : (
                  `PKR ${shipping.toLocaleString()}`
                )}
              </span>
            </div>
            <div className="checkout-totals__row checkout-totals__row--grand">
              <span>Total</span>
              <span className="checkout-totals__grand">
                PKR {total.toLocaleString()}
              </span>
            </div>
          </div>
          <form
            className="checkout-summary-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleProceed();
            }}
          >
            <button type="submit" className="checkout-btn checkout-btn--primary">
              Proceed to payment
            </button>
            <Link to="/cart" className="checkout-btn checkout-btn--ghost">
              Back to cart
            </Link>
          </form>
        </aside>
      </div>
    </CheckoutLayout>
  );
};

export default OrderConfirm;