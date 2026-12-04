import React, { useContext, useEffect, useState } from "react";
import Layout from "../../Components/layout/Layout";
import { db } from "../../Utility/Firebase";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import classes from "./orders.module.css";
import Singlecard from "../../Components/Single products/Singlecard";

function Orders() {
  const [{ user }, dispatch] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      db.collection("users")
        .doc(user.uid)
        .collection("orders")
        .orderBy("created", "desc")
        .onSnapshot((snapshot) => {
          console.log(snapshot);

          setOrders(
            snapshot.docs.map((doc) => {
              return {
                id: doc.id,
                data: doc.data(),
              };
            }),
          );
        });
    } else {
      setOrders([]);
    }
  }, [user]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orders_container}>
          <h2>Your Orders</h2>
          {orders.length === 0 && <p style={{padding:"20px"}}>You don't have any orders yet.</p>}

          <div>
            {orders?.map((eachOrder, i) => {
              return (
                <div key={i}>
                  <hr />
                  <p>Order ID: {eachOrder.id}</p>

                  {eachOrder.data.basket.map((order) => (
                   
                      <Singlecard flex={true} items={order} key={order.id} />
                    
            ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Orders;