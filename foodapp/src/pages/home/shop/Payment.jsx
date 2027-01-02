import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import CheckoutForm from "./CheckoutForm";
import useCart from "../../../hook/useCart";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PK);

const Payment = () => {
  const [cart] = useCart();

  console.log(cart);
  //   calculate final price
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price), 0);
  const totalPrice = cartTotal;

  //  console.log(totalPrice);
   console.log("Total Price:", totalPrice);
  console.log("Price Type:", typeof totalPrice);
  return (
  <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4 py-28">
    {cart.length > 0 ? (
      <Elements stripe={stripePromise}>
        <CheckoutForm price={totalPrice} cart={cart} />
      </Elements>
    ) : (
      <p>Loading cart...</p>
    )}
  </div>
);
};

export default Payment;