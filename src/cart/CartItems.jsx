import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  addItemToCart,
  removeItem,
  removeError,
  removeMessage,
} from "../features/cart/cartSlice";
import { formatProductName } from "../utils/formatProductName";

const CartItems = ({ item }) => {
  const [quantity, setQuantity] = useState(item.quantity);
  const { loading, success, message, error } = useSelector(
    (state) => state.cart,
  );

  const dispatch = useDispatch();
  const displayName = formatProductName(item.name);
  const lineTotal = item.price * quantity;
  const hasQuantityChange = quantity !== item.quantity;

  useEffect(() => {
    setQuantity(item.quantity);
  }, [item.quantity]);

  const increaseQuentity = () => {
    if (quantity >= item.stock) {
      toast.error("Cannot exceed available stock");
      return;
    }
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuentity = () => {
    if (quantity <= 1) {
      toast.error("Quantity cannot be less than 1");
      return;
    }
    setQuantity((prev) => prev - 1);
  };

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Something went wrong");
      dispatch(removeError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success(message, { toastId: "cart" });
      dispatch(removeMessage());
    }
  }, [dispatch, success, message]);

  const updateQuantity = () => {
    if (loading || !hasQuantityChange) return;
    dispatch(addItemToCart({ id: item.productId, quantity }));
  };

  const removeItemFromCart = () => {
    if (loading) return;
    dispatch(removeItem({ id: item.productId }));
    toast.success("Item removed from cart");
  };

  return (
    <li className="cart-line">
      <div className="cart-line__product">
        <Link
          to={`/singleProduct/${item.productId}`}
          className="cart-line__thumb"
        >
          <img src={item.image} alt={displayName} loading="lazy" />
        </Link>
        <div className="cart-line__details">
          <h3 className="cart-line__name">
            <Link to={`/singleProduct/${item.productId}`}>{displayName}</Link>
          </h3>
          <p className="cart-line__unit">
            PKR {item.price.toLocaleString()} each
          </p>
        </div>
      </div>

      <div className="cart-line__meta">
        <div className="cart-line__row cart-line__row--qty">
          <span className="cart-line__label">Quantity</span>
          <div className="cart-qty" aria-label={`Quantity for ${displayName}`}>
            <button
              type="button"
              className="cart-qty__btn"
              onClick={decreaseQuentity}
              aria-label="Decrease quantity"
            >
              <FaMinus size={11} />
            </button>
            <span className="cart-qty__value">{quantity}</span>
            <button
              type="button"
              className="cart-qty__btn"
              onClick={increaseQuentity}
              aria-label="Increase quantity"
            >
              <FaPlus size={11} />
            </button>
          </div>
        </div>

        <div className="cart-line__row cart-line__row--total-col">
          <span className="cart-line__label">Line total</span>
          <p className="cart-line__total">PKR {lineTotal.toLocaleString()}</p>
        </div>

        <div className="cart-line__actions">
          <button
            type="button"
            onClick={updateQuantity}
            disabled={loading || !hasQuantityChange}
            className="cart-btn cart-btn--update"
          >
            Update
          </button>
          <button
            type="button"
            onClick={removeItemFromCart}
            disabled={loading}
            className="cart-btn cart-btn--remove"
          >
            <FaTrash size={12} aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItems;