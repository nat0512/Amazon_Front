import React, { useContext } from "react";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../currency formater/Currencyformater";
import classes from "./Singleprod.module.css";
import { Link } from "react-router-dom";
import { DataContext } from "../DataProvider/DataProvider";
import { Type } from "../../Utility/action.type";
function Singlecard({ items, flex, renderdesc,renderAdd }) {
  // console.log(items);

  const { image, title, id, rating, price, description } = items || {};
  const [state, dispatch] = useContext(DataContext);
  // console.log(state);
  const addToCart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: { image, title, id, rating, price, description },
    });
  };

  return (
    <div
      className={`${classes.card_container} ${
        flex ? classes.product_flexed : ""
      }`}
    >
      <Link to={`products/${id}`}>
        <img src={image} alt="" />
      </Link>
      <div>
        <h3>{title}</h3>
        {renderdesc && <div style={{ maxWidth: "750px" }}>{description}</div>}

        <div className={classes.rating}>
          <Rating value={items?.rating?.rate} precision={0.1} />
          <small>({items?.rating?.count})</small>
        </div>
        <div>
          <CurrencyFormat amount={price} />
        </div>

       {renderAdd &&<button className={classes.button} onClick={addToCart}>
          add to cart
        </button>} 
      </div>
    </div>
  );
}

export default Singlecard;
