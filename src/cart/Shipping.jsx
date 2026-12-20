import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { shippingInfo } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import CheckoutLayout from "../component/checkout/CheckoutLayout";

const Shipping = () => {
  const saved = useSelector((state) => state.cart.shippingDetails);
  const [shippinInfo, setShippingInfo] = useState({
    address: saved?.address || "",
    pinCode: saved?.pinCode || "",
    number: saved?.number || "",
    country: saved?.country || "",
    state: saved?.state || "",
    city: saved?.city || "",
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { address, pinCode, number, country, state, city } = shippinInfo;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(shippingInfo({ address, pinCode, number, country, state, city }));
    navigate("/order/confirm");
  };

  return (
    <CheckoutLayout
      step={1}
      pageTitle="Shipping | ShopEasy"
      title="Shipping details"
      subtitle="Enter where we should deliver your order. You can review everything on the next step."
    >
      <div className="checkout-card">
        <form onSubmit={handleSubmit}>
          <div className="checkout-form-grid checkout-form-grid--two">
            <div className="checkout-field">
              <label htmlFor="address">Street address</label>
              <input
                type="text"
                id="address"
                placeholder="House no., street, area"
                required
                name="address"
                value={address}
                onChange={handleChange}
                autoComplete="street-address"
              />
            </div>
            <div className="checkout-field">
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                placeholder="Pakistan"
                required
                name="country"
                value={country}
                onChange={handleChange}
                autoComplete="country-name"
              />
            </div>
            <div className="checkout-field">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                placeholder="Karachi"
                required
                name="city"
                value={city}
                onChange={handleChange}
                autoComplete="address-level2"
              />
            </div>
            <div className="checkout-field">
              <label htmlFor="state">State / Province</label>
              <input
                type="text"
                id="state"
                placeholder="Sindh"
                required
                name="state"
                value={state}
                onChange={handleChange}
                autoComplete="address-level1"
              />
            </div>
            <div className="checkout-field">
              <label htmlFor="pincode">Postal / PIN code</label>
              <input
                type="text"
                inputMode="numeric"
                id="pincode"
                placeholder="75000"
                required
                name="pinCode"
                value={pinCode}
                onChange={handleChange}
                autoComplete="postal-code"
              />
            </div>
            <div className="checkout-field">
              <label htmlFor="phoneNumber">Phone number</label>
              <input
                type="tel"
                id="phoneNumber"
                placeholder="+92 300 0000000"
                required
                name="number"
                value={number}
                onChange={handleChange}
                autoComplete="tel"
              />
            </div>
          </div>
          <div className="checkout-actions">
            <button type="submit" className="checkout-btn checkout-btn--primary">
              Continue to review
            </button>
          </div>
        </form>
      </div>
    </CheckoutLayout>
  );
};

export default Shipping;