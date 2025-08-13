import React, { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loading from "./Loading";
import { productContext } from "../utils/Context";

const Details = () => {
  /* 

 ; */
  const [data] = useContext(productContext);
  const param = useParams();
  console.log(param, data);

  const { id } = useParams();
  console.log(id);
  const product = data.find((elem) => elem.id === Number(param.id));
  console.log(product);

  const [isExpanded, setIsExpanded] = useState(false);

  return product ? (
    <div className="product_detail_page  w-[80%] h-full  mx-auto flex ">
      <div className="first-container-content w-1/2 h-[70%] my-auto  flex flex-col justify-center px-5 gap-10">
        <h1 className="text-4xl ">{product.title}</h1>
        <div className="text-1xl opacity-75">
          <p className="leading-relaxed">
            {isExpanded
              ? product.description
              : product.description.length > 150
              ? `${product.description.substring(0, 150)}...`
              : product.description}
          </p>
          {product.description.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-fuchsia-600 hover:text-fuchsia-800 font-medium mt-2 transition-colors"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </div>
        <h4 className="capitalize text-lg">
          CATEGORY :- <span>{product.category}</span>
        </h4>
        <h5 className="text-2xl">
          Price:{" "}
          <span className="text-fuchsia-900 font-semibold">
            $ {product.price}
          </span>
        </h5>
        <span className=" flex text-2xl gap-10 ">
          <Link className="border px-6 py-2 rounded-2xl hover:bg-zinc-800 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center my-4">
            Edit
          </Link>
          <Link className="border px-3 py-2 rounded-2xl hover:bg-fuchsia-900 hover:border-zinc-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 justify-center my-4">
            Delete
          </Link>
        </span>
      </div>

      {/* ////////////////////////////////////////////////////////////////////// */}
      <div className="second-container w-1/2 h-full flex items-center justify-center">
        <div className="w-[60%] h-[60%] border-2  overflow-hidden rounded-2xl hover:shadow-lg">
          <img
            className="h-full w-full hover:shadow-2xl object-contain"
            src={product.image}
            alt=""
          />
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;

/* 

*/
