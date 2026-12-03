import React, { useState } from "react";
import Layout from "../../Components/layout/Layout";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ProductUrl } from "../../Api/endpoint";
import Singlecard from "../../Components/Single products/Singlecard";
import classes from "./Results.module.css";
import { useEffect } from "react";

function Results() {
  const [results, setResult] = useState([]);
  const { categoryName } = useParams();
  // console.log(categoryName);
  useEffect(() => {
  axios.get(`${ProductUrl}/products`).then((res) => {
    const filtered = res.data.filter((item) => item.category === categoryName);
   
    setResult(filtered);
  });

  }, [categoryName]);

  return (
    <Layout>
      <section>
        <h1 style={{ padding: "30px" }}>Results</h1>
        <p style={{ padding: "30px" }}>Category/ {categoryName}</p>

        <hr />

        <div className={classes.products_container}>
          {results?.map((products) => (
            <Singlecard key={products.id} items={products} renderAdd={true} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default Results;
