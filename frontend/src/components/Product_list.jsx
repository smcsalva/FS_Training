import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../api/api_base";
import Loading from "./Loading.jsx";

const Product_list = () => {
  const [products, setProducts] = useState([]);
  const [isloading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/products`);
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  if (isloading) return <Loading />;

  return (
    <div className="px-6 py-10 bg-grey-50 min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Product List
      </h1>

      <div className="max-w-screen-2xl mx-auto px-16 flex flex-col items-center justify-center grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.slice(0, 6).map((product, index) => (
          <div
            key={index}
            className="bg- rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <img
              src={`${BASE_URL}${product.image}`}
              alt={product.name}
              className="w-50 h-auto object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {product.product_name}
              </h2>
              <p className="text-gray-600 text-sm">{product.brand}</p>
              <p className="text-gray-500 text-sm mb-2">{product.category}</p>
              <div className="grid grid-cols-[2fr_1fr] gap-8">
                <div className="text-lg font-bold text-indigo-600">
                  ${product.product_price}
                </div>
                <button className="bg-primary - rounded-xl py-2 shadow-md hover:bg-primary/80 transition-shadow duration-300 color-black overflow-hidden">
                  <div className="flex justify-center font-bold text-white ">
                    BUY
                  </div>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <Link
          to="/all_products"
          className="items-center bg-primary - rounded-xl py-2 shadow-md hover:bg-primary/80 transition-shadow duration-300 overflow-hidden my-20"
        >
          <div className="flex justify-center font-bold text-white px-20">
            View all products
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Product_list;
