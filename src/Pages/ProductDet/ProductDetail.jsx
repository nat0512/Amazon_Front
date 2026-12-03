import React, { useEffect, useState } from "react";
import Layout from "../../Components/layout/Layout";
import { useParams } from "react-router-dom";
import axios from "axios";
import { ProductUrl } from "../../Api/endpoint";
import Singlecard from "../../Components/Single products/Singlecard";
import Loader from "../../Components/Loader/Loader";
function ProductDetail() {
  const { productId } = useParams();
  const [isLoading, setisLoading] = useState(true);
  const [state, setstate] = useState([]);
  useEffect(() => {
    setisLoading(true);
    axios
      .get(`${ProductUrl}/products/${productId}`)
      .then((res) => {
        setstate(res.data);
        setisLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setisLoading(false);
      });
  }, [productId]);
  return (
    <Layout>
      <br />
      {isLoading ? <Loader /> : <Singlecard items={state} flex={true} renderdesc={ true} renderAdd={true} />}
    </Layout>
  );
}

export default ProductDetail;
