import React from "react";
import ProductGuide from "../components/ProductGuide";
import Product_list from "../components/Product_list";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Products = () => {
  return (
    <div>
      <ProductGuide />
      <Product_list />
      <Footer />
    </div>
  );
};

export default Products;
