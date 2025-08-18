import React, { useContext, useState } from "react";
import { productContext } from "../utils/Context";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();
  const [products, setproducts] = useContext(productContext);
  const [title, settitle] = useState("");
  const [image, setimage] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");

  const AddProductHandler = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !image.trim() ||
      !category.trim() ||
      !price.trim() ||
      !description.trim()
    ) {
      toast.error("Please fill in all the fields");
      return;
    }

    // Create new product with unique ID
    const product = {
      id: Date.now(), // Using timestamp for unique ID
      title: title,
      image: image,
      category: category,
      price: parseFloat(price),
      description: description,
      isLocal: true, // Mark as locally created
    };

    // Update products array
    const updatedProducts = [...products, product];

    // Update context state
    setproducts(updatedProducts);

    // Save to single localStorage
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    toast.success("New Product Added!");
    navigate("/");
  };

  return (
    <>
      <form
        onSubmit={AddProductHandler}
        className="product_detail_page w-screen h-screen p-20 flex items-center justify-center flex-col gap-5"
      >
        <h1 className="text-5xl mb-10">Create New Product</h1>
        <input
          type="url"
          placeholder="Image URL"
          className="text-md w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          onChange={(e) => setimage(e.target.value)}
          value={image}
        />
        <input
          type="text"
          placeholder="title"
          className="text-md w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          onChange={(e) => settitle(e.target.value)}
          value={title}
        />
        <div className="w-[40%] flex gap-5">
          <input
            type="text"
            placeholder="category"
            className="text-md w-1/2 rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
            onChange={(e) => setcategory(e.target.value)}
            value={category}
          />
          <input
            type="number"
            placeholder="price"
            className="text-md w-1/2 rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
            onChange={(e) => setprice(e.target.value)}
            value={price}
          />
        </div>
        <textarea
          placeholder="Enter Product description"
          className="text-md h-40 w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          rows={8}
          onChange={(e) => setdescription(e.target.value)}
          value={description}
        />
        <button className="border px-5 py-3 text-2xl font-semibold rounded-2xl hover:bg-zinc-800 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center my-4">
          Add new Product
        </button>
      </form>
      <button
        onClick={() => navigate("/")}
        className="absolute border px-5 py-2 my-5 mx-5 font-semibold rounded-2xl hover:bg-zinc-800 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
      >
        Home
      </button>
    </>
  );
};

export default Create;

/* 

  const navigate = useNavigate();
  const [products, setproducts] = useContext(productContext);
  const [title, settitle] = useState("");
  const [image, setimage] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");

  const AddProductHandler = (e) => {
    e.preventDefault();
    
    if (
      !title.trim() ||
      !image.trim() ||
      !category.trim() ||
      !price.trim() ||
      !description.trim()
    ) {
      toast.error("Please fill in all the fields");
      return;
    }

    // Create new product with unique ID
    const product = {
      id: Date.now(), // Using timestamp for unique ID
      title: title,
      image: image,
      category: category,
      price: parseFloat(price),
      description: description,
      isLocal: true // Mark as locally created
    };

    // Update products array
    const updatedProducts = [...products, product];
    
    // Update context state
    setproducts(updatedProducts);
    
    // Save to single localStorage
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    
    toast.success("New Product Added!");
    navigate("/");
  };


*/
