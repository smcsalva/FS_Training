import React from "react";
import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import ProductGuide from "../components/ProductGuide.jsx";
import Product_list from "../components/Product_list.jsx";
import Partner from "../components/Partner.jsx";
import Footer from "../components/Footer.jsx";

const Home = () => {
  return (
    <div>
      <Hero />
      <ProductGuide />
      <Product_list />
      <Partner />
      <Footer />
    </div>
  );
};

export default Home;
