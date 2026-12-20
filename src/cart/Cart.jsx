import React from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import PageHero from "../component/PageHero";
import CartItems from "./CartItems";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
import Loader from "../component/Loader";
import PageTitle from "../component/PageTitle";
import "../css/Cart.css";

const Cart = () => {
  const { cartItems, loading } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.05;
  const shipping = subtotal < 1000 ? 0 : 500;
  const total = subtotal + tax + shipping;

  const goToCheckout = () => {
    if (isAuthenticated) {
      navigate("/shipping");
    } else {
      navigate(`/login?redirect=/shipping`);
    }
  };

  return (
    <>
      <PageTitle title="Shopping Cart | ShopEasy" />
      <Navbar />
      {loading ? (
        <Loader variant="cart" />
      ) : (
        <main className="cart-page">
          <PageHero
            current="Cart"
            title="Shopping cart"
            subtitle={
              cartItems.length > 0
                ? `Review your items before checkout — ${itemCount} ${itemCount === 1 ? "item" : "items"} in your bag.`
                : "Your bag is empty — discover something you’ll love."
            }
          />
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty__icon" aria-hidden="true">
                <FaShoppingBag />
              </span>
              <h2 className="cart-empty__title">Your cart is empty</h2>
              <p className="cart-empty__text">
                Browse our collection and add products to see them here.
              </p>
              <Link to="/products" className="cart-empty__cta">
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="page-container cart-page__inner">
              <div className="cart-layout">
                <section aria-labelledby="cart-items-heading">
                  <h2 id="cart-items-heading" className="sr-only">
                    Cart items
                  </h2>
                  <ul className="cart-lines">
                    {cartItems.map((item) => (
                      <CartItems item={item} key={item.productId} />
                    ))}
                  </ul>
                </section>

                <aside className="cart-summary" aria-labelledby="cart-summary-title">
                  <div className="cart-summary__head">
                    <h2 id="cart-summary-title" className="cart-summary__title">
                      Order summary
                    </h2>
                    <span className="cart-summary__count">
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <div className="cart-summary__rows">
                    <div className="cart-summary__row">
                      <span>Subtotal</span>
                      <span>PKR {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="cart-summary__row">
                      <span>Tax (5%)</span>
                      <span>PKR {Math.round(tax).toLocaleString()}</span>
                    </div>
                    <div className="cart-summary__row">
                      <span>Shipping</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="cart-summary__free">Free</span>
                        ) : (
                          `PKR ${shipping.toLocaleString()}`
                        )}
                      </span>
                    </div>
                    <div className="cart-summary__row cart-summary__row--total">
                      <span>Total</span>
                      <span className="cart-summary__total">
                        PKR {total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-summary__checkout"
                    onClick={goToCheckout}
                  >
                    Proceed to checkout
                  </button>
                  <p className="cart-summary__note">
                    Taxes and shipping calculated at summary. Sign in required
                    for checkout.
                  </p>
                  <Link to="/products" className="cart-summary__continue">
                    Continue shopping
                  </Link>
                </aside>
              </div>
            </div>
          )}
        </main>
      )}
      <Footer />
    </>
  );
};

export default Cart;