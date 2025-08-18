import React, { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { productContext } from "../utils/Context";
import { toast } from "react-toastify";

const Edit = () => {
  const [products, setproducts] = useContext(productContext);
  const { id } = useParams();
  const navigate = useNavigate();

  // STEP 1: Find the product - handle both string and number IDs properly
  const productToEdit = products.find((item) => {
    // Convert both to strings for comparison
    return String(item.id) === String(id);
  });

  console.log("ID from URL:", id, "Type:", typeof id);
  console.log("Product found:", productToEdit);

  // STEP 2: Initialize form fields with existing product data
  const [title, settitle] = useState("");
  const [image, setimage] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");

  // STEP 3: When component loads, fill the form with existing product data
  useEffect(() => {
    if (productToEdit) {
      settitle(productToEdit.title || "");
      setimage(productToEdit.image || "");
      setcategory(productToEdit.category || "");
      setprice(String(productToEdit.price) || ""); // Convert to string
      setdescription(productToEdit.description || "");
    } else {
      // Product not found, redirect back
      toast.error("Product not found!");
      navigate("/");
    }
  }, [productToEdit, navigate]);

  // STEP 4: Update handler (not Add)
  const UpdateProductHandler = (e) => {
    e.preventDefault();

    // Fixed validation - convert price to string for trim check
    if (
      !title.trim() ||
      !image.trim() ||
      !category.trim() ||
      !String(price).trim() || // Convert to string first
      !description.trim()
    ) {
      toast.error("Please fill in all the fields");
      return;
    }

    // STEP 5: Create updated product object (keeping the ORIGINAL ID and TYPE!)
    const updatedProduct = {
      ...productToEdit, // Keep all original properties including ID
      title: title,
      image: image,
      category: category,
      price: parseFloat(price),
      description: description,
      isEdited: true, // Optional: mark as edited
    };

    // STEP 6: Update the products array (REPLACE the old product)
    const updatedProducts = products.map((product) => {
      // Compare IDs as strings to handle both number and string IDs
      return String(product.id) === String(updatedProduct.id)
        ? updatedProduct
        : product;
    });

    // STEP 7: Update context state
    setproducts(updatedProducts);

    // STEP 8: Save to localStorage (overwrites everything)
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    toast.success("Product Updated Successfully!");
    navigate(`/details/${id}`); // Navigate to details page to see changes
  };

  return (
    <>
      <form
        onSubmit={UpdateProductHandler}
        className="product_detail_page w-screen h-screen p-20 flex items-center justify-center flex-col gap-5"
      >
        <h1 className="text-5xl mb-10">Edit Product</h1>

        {/* Each input now has value from existing product */}
        <input
          type="url"
          placeholder="Image URL"
          className="text-md w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          onChange={(e) => setimage(e.target.value)}
          value={image} // Shows current product image
        />

        <input
          type="text"
          placeholder="Title"
          className="text-md w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          onChange={(e) => settitle(e.target.value)}
          value={title} // Shows current product title
        />

        <div className="w-[40%] flex gap-5">
          <input
            type="text"
            placeholder="Category"
            className="text-md w-1/2 rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
            onChange={(e) => setcategory(e.target.value)}
            value={category} // Shows current product category
          />

          <input
            type="number"
            placeholder="Price"
            className="text-md w-1/2 rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
            onChange={(e) => setprice(e.target.value)}
            value={price} // Shows current product price
          />
        </div>

        <textarea
          placeholder="Enter Product description"
          className="text-md h-40 w-[40%] rounded-2xl bg-zinc-900 p-3 hover:border-2 hover:border-zinc-700"
          rows={8}
          onChange={(e) => setdescription(e.target.value)}
          value={description} // Shows current product description
        />

        <div className="flex gap-5">
          <button
            type="submit"
            className="border px-5 py-3 text-2xl font-semibold rounded-2xl hover:bg-zinc-800 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Update Product
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border px-5 py-3 text-2xl font-semibold rounded-2xl hover:bg-red-900 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );
};

export default Edit;
