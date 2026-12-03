import React, { useActionState, useContext, useState } from "react";
import Layout from "../../Components/layout/Layout";
import classes from "./Payment.module.css";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import Singlecard from "../../Components/Single products/Singlecard";
import { useElements, useStripe, CardElement } from "@stripe/react-stripe-js";
import CurrencyFormat from "../../Components/currency formater/Currencyformater";
import { axiosInstance } from "../../Api/axios";
import { ClipLoader } from "react-spinners";
import { db } from "../../Utility/Firebase";
import { useNavigate } from "react-router-dom";
import { Type } from "../../Utility/action.type";

function Payments() {
  const [{ user, basket }, dispatch] = useContext(DataContext);
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setcardError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    e?.error?.message ? setcardError(e?.error?.message) : setcardError("");
  };
  const totalitem = basket?.reduce((amount, items) => {
    return items.amount + amount;
  }, 0);
  const total = basket?.reduce((amount, items) => {
    return items.price * items.amount + amount;
  }, 0);

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      setProcessing(true);
      const response = await axiosInstance({
        method: "POST",
        url: `/payment/create?total=${total * 100}`,
      });
      console.log(response.data);
      const clientSecret = response.data?.clientSecret;
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
          },
        },
      );
      console.log(paymentIntent);
      if (error) {
        throw error;
      }
      await db
        .collection("users")
        .doc(user?.uid)
        .collection("orders")
        .doc(paymentIntent?.id)
        .set({
          basket: basket,
          amount: paymentIntent?.amount,
          created: paymentIntent?.created,
        });
      // emptying the basket
      dispatch({
        type: Type.EMPTY_BASKET,
      });

      setProcessing(false);
      navigate("/orders", {
        state: { msg: "your order has been placed successfully " },
      });
    } catch (error) {
      setProcessing(false);
      console.log(error);
    }
  };
  return (
    <Layout>
      <div className={classes.Payment_header}>Checkout ({totalitem}) items</div>
      <section className={classes.payment}></section>
      <div className={classes.flex}>
        <h3>Delivery address</h3>
        <div>
          <div>{user?.email}</div>
          <div>123 React lane</div>
          <div>Chicago, IL</div>
        </div>
      </div>
      <hr />
      <div className={classes.flex}>
        <h3> Review items in delivery</h3>
        <div>
          {basket?.map((item) => (
            <Singlecard items={item} flex={true} />
          ))}
        </div>
      </div>
      <div className={classes.flex}>
        <h3>Payment methods</h3>
        <div className={classes.Payment_container}>
          <div className={classes.Payment_details}>
            {cardError && <small style={{ color: "red" }}>{cardError}</small>}
            <form onSubmit={handlePayment} action="">
              <CardElement onChange={handleChange}></CardElement>
              <div className={classes.Payment_price}>
                <div>
                  <span style={{ display: "flex", gap: "5px" }}>
                    <p>Total order | </p>
                    <CurrencyFormat amount={total}></CurrencyFormat>
                  </span>
                </div>
                <button type="submit">
                  {processing ? (
                    <div className={classes.loading}>
                      <ClipLoader size={12} color="grey" />{" "}
                      <p>Please wait...</p>
                    </div>
                  ) : (
                    "Pay now"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Payments;
