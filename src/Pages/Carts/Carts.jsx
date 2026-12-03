import React, { useContext } from "react";
import Layout from "../../Components/layout/Layout";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import Singlecard from "../../Components/Single products/Singlecard";
import CurrencyFormat from "../../Components/currency formater/Currencyformater";
import { Link } from "react-router-dom";
import classes from "./Cart.module.css";
import { Type } from "../../Utility/action.type";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
function Carts() {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const totalItems = basket?.reduce((amount, item) => amount + item.amount, 0);

  const total = basket?.reduce((amount, items) => { return items.price * items.amount + amount; }, 0);
  const increament = (item) => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item,
    });
  }
  const decreament = (id) => {
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id,
    });
  };
  console.log(basket);
  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.carts_container}>
          <h2>hello</h2>
          <h3>Your shopping basket</h3>
          <hr />
          {basket?.length == 0 ? (
            <p>oops ! No items in your cart</p>
          ) : (
            basket?.map((items, i) => {
              return (
                <section className={classes.cart_product}>
                  <Singlecard
                    key={i}
                    items={items}
                    renderdesc={true}
                    flex={true}
                    renderAdd={false}
                  />
                  <div className={classes.btn_container}>
                    <button
                      className={classes.btn}
                      onClick={() => increament(items)}
                    >
                      <IoIosArrowUp size={20} />
                    </button>
                    <span>{items.amount}</span>
                    <button
                      className={classes.btn}
                      onClick={() => decreament(items.id)}
                    >
                      <IoIosArrowDown size={20} />
                    </button>
                  </div>
                </section>
              );
            })
          )}
        </div>
        <br />
        <br />
        <br />
        {basket?.length !== 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({totalItems}) items</p>
              <CurrencyFormat amount={total} />
            </div>
            <br />
            <br />
            <span>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </span>{" "}
            <Link to="/payments">Continue to checkout </Link>
          </div>
        )}
      </section>
    </Layout>
  );
}

export default Carts;
