import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios'
import Singlecard from './Singlecard';
import classes from "./Singleprod.module.css";
import Loader from '../Loader/Loader';

function Single() {
  const [product, setproduct] = useState([]);
  const [isLoading, setLoading] = useState(false);
    useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
            .then((res) => {
              setproduct(res.data)
              setLoading(false);
            }).catch((err) => {
              console.log(err);
              setLoading(false)
        })
       
    }, []);
  return (
    <>{isLoading?(<Loader/>):(<section className={classes.products_container}>
        {product.map((siglproduct) => (
          <Singlecard items={siglproduct} key={siglproduct.id} renderAdd={true} />
        ))}
      </section>)
      
    }</>
  );
}

export default Single
