import React from "react";
import { FiMenu } from "react-icons/fi";
import classes from "./Header.module.css";
function Lowerhead() {
  return (
    <div className={classes.lower_container}>
      
        <ul >
        <li>
          <FiMenu />
        </li>
        <li>All</li>
        <li>Today's Deals</li>
        <li>Customer Services</li>
        <li>Registry</li>
        <li>Gift Cards</li>
        <li>Sell</li>
      </ul>
    </div>
  );
}

export default Lowerhead;
