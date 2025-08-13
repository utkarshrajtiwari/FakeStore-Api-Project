import React, { useContext, useEffect, useState } from "react";
import NavBar from "./NavBar";
import { Link, useLocation } from "react-router-dom";
import { productContext } from "../utils/Context";
import Loading from "./Loading";

const Home = () => {
  const [productsData] = useContext(productContext);
  const [products, setproducts] = useState([]);

  const { search } = useLocation();
  console.log("URL searched!", search);

  //home ke liye phle se set kar diya
  let category = null;
  if (search && search.includes("=")) {
    const categoryParam = search.split("=")[1];
    if (
      categoryParam &&
      categoryParam !== "undefined" &&
      categoryParam !== ""
    ) {
      category = decodeURIComponent(categoryParam);
    }
  }

  console.log("Extracted Category!", category);

  useEffect(() => {
    if (productsData && productsData.length > 0) {
      let filteredProducts;
      if (category) {
        filteredProducts = productsData.filter(
          (product) => product.category.toLowerCase() === category.toLowerCase()
        );
        console.log(
          `filtered Product for Category! ${category} `,
          filteredProducts
        );
      } else {
        filteredProducts = productsData;
        console.log("Showing all Products", filteredProducts);
      }
      setproducts(filteredProducts);
    }
  }, [productsData, category]);

  return (
    <>
      <NavBar />
      {products ? (
        <div className="min-h-screen w-[80%] flex px-10 py-10 flex-wrap gap-4 overflow-y-auto">
          {products.map((elem, index) => {
            return (
              <Link
                key={index}
                to={`/details/${elem.id}`}
                className="h-80 w-60 m-3 bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl relative group "
              >
                <div className="image-div w-full h-full overflow-hidden">
                  <img
                    className="w-full h-full object-contain transform transition-all duration-200 group-hover:scale-105"
                    src={elem.image}
                    alt=""
                  />
                </div>

                {/* Blur Overlay */}
                <div className="absolute inset-0 h-full w-full flex flex-col items-end justify-end gap-3">
                  <div className="backdrop-blur-2xl rounded-l-2xl text-2xl px-5 py-2 text-fuchsia-500">
                    $ {elem.price}
                  </div>
                  <div className="backdrop-blur-2xl w-full text-center text-md py-3 font-semibold">
                    {elem.title}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <Loading />
      )}
    </>
  );
};

export default Home;

/* 
  const [productsData] = useContext(productContext);
  const [products, setproducts] = useState([]);

  const { search } = useLocation();
  console.log("URL searched!", search);

  //home ke liye phle se null set kar diya
  let category = null;
  if (search && search.includes("=")) {
    const categoryParam = search.split("=")[1];
    if (
      categoryParam &&
      categoryParam !== "undefined" &&
      categoryParam !== ""
    ) {
      category = decodeURIComponent(categoryParam);
    }
  }

  console.log("Extracted Category", category);

  useEffect(() => {
    if (productsData && productsData.length > 0) {
      let filteredProducts;

      if (category) {
        //specific category ke Products filter
        filteredProducts = productsData.filter(
          (product) => product.category.toLowerCase() === category.toLowerCase()
        );
        console.log(
          `filtered Products for Category ${category}`,
          filteredProducts
        );
      } else {
        //sare products ko dikhane hai
        filteredProducts = productsData;
        console.log("Showing all Product", filteredProducts);
      }
      setproducts(filteredProducts);
    }
  }, [productsData, category]);
*/
