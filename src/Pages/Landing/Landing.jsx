import React from 'react'
import Carousels from '../../Components/Carousel/Carousels';
import Category from '../../Components/Category/Category';
import Single from '../../Components/Single products/Single';
import Layout from '../../Components/layout/Layout';

function Landing() {
  return (
    <Layout>
      <Carousels />
      <Category />
      <Single />
    </Layout>
  );
}

export default Landing
