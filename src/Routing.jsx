import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing/Landing";
import Auth from "./Pages/Auth/Auth";
import Payments from "./Pages/Payments/Payments";
import Orders from "./Pages/Orders/Orders";
import Cart from "./Pages/Carts/Carts";
import Results from "./Pages/Results/Results";
import ProductDetail from "./Pages/ProductDet/ProductDetail";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Protectedroute from "./Components/Protectedroute/Protectedroute";
const stripePromise = loadStripe(
  "pk_test_51S11ZqFYCgPOGdDzakTCTLe95nwmGIA1yoF0fb4GBreeYRSN57XbVugNAPDORgjTKiQPpPRAw7apKsrfAaOtY2fD00u3gDhEZO",
);

function Routing() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/payments"
          element={
            <Protectedroute
              msg={"You need to login to access payments"}
              redirect={"/auth"}
            >
              <Elements stripe={stripePromise}>
                <Payments />
              </Elements>
            </Protectedroute>
          }
        />
        <Route
          path="/orders"
          element={
            <Protectedroute
              msg={"You need to login to view orders"}
              redirect={"/orders"}
            >
              <Orders />
            </Protectedroute>
          }
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/category/:categoryName" element={<Results />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}

export default Routing;
