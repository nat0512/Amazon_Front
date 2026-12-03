import React, { useContext } from "react";
import { CiLocationOn } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { BiCart } from "react-icons/bi";
import classes from "./Header.module.css";
import Lowerhead from "./Lowerhead";
import { Link } from "react-router-dom";
import { DataContext } from "../DataProvider/DataProvider";
import { auth } from "../../Utility/Firebase";
function Header() {
  const [{ user, basket }, dispatch] = useContext(DataContext);
  // console.log(basket.length);
  const totalitem = basket?.reduce((amount, items) => {
    return items.amount + amount;
  }, 0);
  return (
    <section className={classes.fixed}>
      <section className={classes.header_container}>
        <div className={classes.logo_container}>
          <Link to="/">
            <img
              src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
              alt="amazon logo"
            />
          </Link>
        </div>
        <div className={classes.delivery}>
          <span>
            <CiLocationOn />
          </span>

          <div>
            <p>Delivered to</p>
            <span>Ethiopia</span>
          </div>
        </div>

        <div className={classes.search}>
          {/* search */}
          <select name="" id="">
            <option value="">All</option>
          </select>
          <input type="text" name="" id="" placeholder="Search products" />
          <FaSearch size={38} />
        </div>
        {/* right side links */}
        <div className={classes.order_container}>
          <a
            href="
                  "
            className={classes.language}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Flag_of_the_United_States.png/960px-Flag_of_the_United_States.png"
              alt="US flag"
            />
            <select name="" id="">
              <option value="">EN</option>
            </select>
          </a>

          <Link to={!user && "/auth"}>
            <div>
              {user ? (
                <>
                  <p>Hello,{user.email.split("@")[0]} </p>
                  <span
                    onClick={() => {
                      auth.signOut();
                    }}
                  >
                    Sign Out
                  </span>
                </>
              ) : (
                <>
                  <p>Hello, Sign in</p>
                  <span>Account & Lists</span>
                </>
              )}
            </div>
          </Link>
          <Link to="/orders">
            <p>Returns</p>
            <span>& Orders</span>
          </Link>

          <Link to="/cart" className={classes.cart}>
            <BiCart size={35} />

            <span>{totalitem}</span>
          </Link>
        </div>
      </section>
      <Lowerhead />
    </section>
  );
}

export default Header;
