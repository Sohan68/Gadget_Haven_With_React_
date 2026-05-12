import React from "react";
import { useState } from "react";
import { NavLink, useLoaderData, useParams } from "react-router-dom";
import { FiXCircle } from "react-icons/fi";
import { addToStoredDB } from "../Utility/Utility";
const WishList = ({ gadget, onRemove }) => {
  const [activeCategory, setActiveCategory] = useState("All");

  const {
    product_id,
    product_title,
    product_image,
    price,
    category,
    description,
  } = gadget;

  return (
    <div className="">
      <div className="md:flex md:flex-row justify-between items-center card text-black bg-white px-8 py-4 md:py-0">
        {/* img  */}
        <div>
          <figure className="h-32 w-40 md:w-60 md:h-60">
            <img src={product_image} alt={category} className="rounded-xl" />
          </figure>
        </div>
        {/* details  */}
        <div className=" p-8 lg:-ml-24 xl:-ml-96 2xl:-ml-[600px]">
          <div className="">
            <h2 className=" text-2xl font-bold">{product_title} </h2>
            <p className="text-lg md:w-72 mx-auto">{description} </p>
            <p className="text-xl font-bold text-gray-500">Prices: {price} $</p>
            {/*button*/}
            {/* <button
              onClick={() => {
                handleMarkAsCurt(product_id);
              }}
              className="detailss btn btn-ghost rounded-3xl btn-outline text-[#9538e2] p-2"
            >
              <div className=" flex gap-2">
                <p> Add To Cart</p>
                <FaShoppingCart className="text-lg" />
              </div>
            </button> */}
          </div>
        </div>
        {/* x icon  */}
        <div>
          <FiXCircle
            onClick={() => onRemove(product_id)}
            className=" text-4xl text-[#FF0000] cursor-pointer"
          />{" "}
        </div>
      </div>
    </div>
  );
};

export default WishList;
