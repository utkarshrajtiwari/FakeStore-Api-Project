import React, { useContext, useState } from "react";
import { TbCategoryPlus, TbShoppingBag } from "react-icons/tb";
import { SiPolestar } from "react-icons/si";
import { MdOutlineInventory2, MdVerified } from "react-icons/md";
import { FiUsers, FiImage, FiPlus } from "react-icons/fi";
import { productContext } from "../utils/Context";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [products] = useContext(productContext);

  const [selectedCategory, setSelectedCategory] = useState("all");

  let category = [];

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
  };

  let distinctCategory =
    products && products.reduce((acc, cv) => [...acc, cv.category], []);

  category = [...new Set(distinctCategory)];

  return (
    <nav className="w-[20%] h-screen bg-zinc-900 flex flex-col overflow-hidden text-center py-5 px-5 border-r">
      <a
        className="border px-3 py-2 rounded-2xl hover:bg-zinc-800 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center my-4"
        href="/create"
      >
        <MdOutlineInventory2 className="text-lg" />
        Add new Product
      </a>

      <hr className="my-3 w-full" />

      <h1 className="text-xl px-1 flex gap-4 items-center justify-center py-4 font-semibold">
        <TbCategoryPlus className="text-2xl" /> Category
      </h1>

      <ul className="text-left flex flex-col gap-3">
        <Link
          to="/"
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-md ${
            selectedCategory === "all"
              ? "bg-zinc-800 text-white border-l-4 border-fuchsia-900 shadow-lg"
              : "hover:bg-zinc-800 hover:text-white hover:border-l-2 hover:border-fuchsia-500"
          }`}
          onClick={() => handleCategorySelect("all")}
        >
          <TbShoppingBag className="text-xl" />
          <span className="capitalize font-medium">All Products</span>
        </Link>

        {category.map((categories, index) => {
          return (
            <Link
              to={`/?category=${categories}`}
              key={index}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-md ${
                selectedCategory === categories
                  ? "bg-zinc-800 border-l-4 border-fuchsia-900 shadow-lg"
                  : "hover:bg-zinc-800 hover:border-l-2 hover:border-fuchsia-500"
              }`}
              onClick={() => handleCategorySelect(categories)}
            >
              <SiPolestar className="text-xl" />
              <span className="capitalize font-medium">{categories}</span>
            </Link>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavBar;
