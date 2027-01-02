
import React, { useEffect, useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { FaPaypal } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hook/useAuth";
import useAxiosSecure from "../../../hook/useAxiosSecure";

const CheckoutForm = ({ price, cart }) => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [cardError, setCardError] = useState("");
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    if (typeof price !== "number" || price < 1) {
      console.log("Invalid price:", price);
      return;
    }

    axiosSecure
      .post("/create-payment-intent", { price })
      .then((res) => {
        console.log("Client Secret:", res.data.clientSecret);
        setClientSecret(res.data.clientSecret);
      })
      .catch((error) => {
        console.log(
          "Payment Intent Error:",
          error.response?.data || error.message
        );
      });
  }, [price, axiosSecure]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);

    if (card == null) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      console.log("[error]", error);
      setCardError(error.message);
    } else {
      setCardError("success");
      console.log("[PaymentMethod]", paymentMethod);
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: card,
          billing_details: {
            name: user?.displayName || "anonymous",
            email: user?.email || "unknown",
          },
        },
      });

    if (confirmError) {
      console.log(confirmError);
      setCardError(confirmError.message);
      return;
    }

    console.log(paymentIntent);

    if (paymentIntent?.status === "succeeded") {
      console.log(paymentIntent.id);

      setCardError(`Your transaction id is ${paymentIntent.id}`);

      const paymentInfo = {
        email: user.email,
        transitionId: paymentIntent.id,
        price,
        quantity: cart.length,
        status: "Order pending",
        itemName: cart.map((item) => item.name),
        cartItems: cart.map((item) => item._id),
        menuItems: cart.map((item) => item.menuItemId),
      };

      console.log(paymentInfo);

      // send info to backend
      axiosSecure.post("/payments", paymentInfo).then((res) => {
        console.log(res.data);
        navigate("/order");
        alert("payment successfull");
      });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row justify-start gap-8">
      {/* left side */}
      <div className="md:w-1/2 w-full space-y-3">
        <h4 className="text-lg  text-lg font-bold">Order Summary</h4>
        <p className="text-black font-bold">Total Price: ${price}</p>
        <p className="text-black font-bold">Number of Items: {cart.length}</p>
      </div>

      {/* right side */}
      <div className="md:w-1/2 w-full space-y-3 card shrink-0 w-full max-w-sm shadow-2xl bg-white px-4 py-8 border border-4 border-black">
        <h4 className="text-lg text-black font-semibold">
          {" "}
          Process your payment
        </h4>
        <h5 className=" font-bold">Credit/Debit Cart</h5>

        {/* stripe form */}
        <form onSubmit={handleSubmit}>
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#9e2146",
                },
              },
            }}
          />

          <button
            type="submit"
            disabled={!stripe || !clientSecret}
            className="btn btn-sm mt-5 bg-green btn-primary w-full text-white"
          >
            Pay
          </button>
        </form>

        {cardError && <p className="text-red">{cardError}</p>}

        {/* paypal */}
        <div className="mt-5 text-center">
          <hr />
          <button type="submit" className="btn btn-sm bg-green mt-6 text-black">
            <FaPaypal /> Pay with PayPal
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
