import React, { createContext, useEffect, useState } from "react";
import axios from "./Axios";

export const productContext = createContext();

const Context = (props) => {
  const [products, setproducts] = useState([]);

  const getproducts = async () => {
    try {
      // Check if we have products in localStorage first
      const storedProducts = localStorage.getItem("products");

      if (storedProducts) {
        // If we have stored products, use them (this includes any modifications)
        setproducts(JSON.parse(storedProducts));
      } else {
        // First time: fetch from API and store
        const { data } = await axios("/products");
        setproducts(data);
        localStorage.setItem("products", JSON.stringify(data));
      }
    } catch (error) {
      console.log("Error fetching products:", error);
      // If API fails, still check localStorage
      const storedProducts = localStorage.getItem("products");
      if (storedProducts) {
        setproducts(JSON.parse(storedProducts));
      }
    }
  };

  useEffect(() => {
    getproducts();
  }, []);

  return (
    <productContext.Provider value={[products, setproducts]}>
      {props.children}
    </productContext.Provider>
  );
};

export default Context;

/* 
  const [products, setproducts] = useState([]);

  const getproducts = async () => {
    try {
      // Check if we have products in localStorage first
      const storedProducts = localStorage.getItem("products");

      if (storedProducts) {
        // If we have stored products, use them (this includes any modifications)
        setproducts(JSON.parse(storedProducts));
      } else {
        // First time: fetch from API and store
        const { data } = await axios("/products");
        setproducts(data);
        localStorage.setItem("products", JSON.stringify(data));
      }
    } catch (error) {
      console.log("Error fetching products:", error);
      // If API fails, still check localStorage
      const storedProducts = localStorage.getItem("products");
      if (storedProducts) {
        setproducts(JSON.parse(storedProducts));
      }
    }
  };

  useEffect(() => {
    getproducts();
  }, []);

*/