import React from "react";
import { MdLocalShipping } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";
import { BsBank2 } from "react-icons/bs";
import "../css/ShippingPath.css";

const steps = [
  { name: "Shipping", icon: MdLocalShipping },
  { name: "Confirm order", icon: GiConfirmed },
  { name: "Payment", icon: BsBank2 },
];

const ShippingPath = ({ currentStep }) => (
  <nav className="checkout-stepper" aria-label="Checkout progress">
    <ol className="checkout-stepper__list">
      {steps.map(({ name, icon: Icon }, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isComplete = stepNum < currentStep;
        return (
          <li
            key={name}
            className={`checkout-stepper__item ${isActive ? "is-active" : ""} ${isComplete ? "is-complete" : ""}`}
            aria-current={isActive ? "step" : undefined}
          >
            <span className="checkout-stepper__icon" aria-hidden="true">
              <Icon />
            </span>
            <p className="checkout-stepper__label">{name}</p>
          </li>
        );
      })}
    </ol>
  </nav>
);

export default ShippingPath;