import React from 'react'
import { catgs } from './Categimg'
import classes from "./category.module.css"
import Categorycard from './Categorycard'
function Category() {
  return (
    <section className={classes.category_container}>
      {catgs.map((infos) => (
        <Categorycard data={infos} />
      ))}
    </section>
  );
}

export default Category
