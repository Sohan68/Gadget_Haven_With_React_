import React from "react";
import "./Detailss.css";
import { MdOutlineStarPurple500, MdOutlineStarHalf } from "react-icons/md";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router-dom";
import { addToStoredDB, addToStoredDBWishList } from "../Utility/Utility";

const Details = () => {
  const { id } = useParams();
  const data = useLoaderData();
  if (!data) {
    return <div className="text-center py-20">Loading...</div>;
  }
  const gadgetId = parseInt(id);
  const singleData = data.find((gadget) => gadget.product_id === gadgetId);
  // <button onClick={() => toast("Added to cart")} className="btn">
  //   Add to Cart
  // </button>;
  const {
    product_id,
    product_title,
    product_image,
    price,
    category,
    description,
    specification,
    availability,
    rating,
    brand,
    model,
  } = singleData;

  const handleMarkAsCurt = (id) => {
    addToStoredDB(id);
  };
  const handleMarkAsWishList = (id) => {
    addToStoredDBWishList(id);
  };
  return (
    <div className="">
      {/* <title>{product_title} </title> */}
      <div className="w-full bg-[#9538E2] ">
        <div className="md:w-3/5 lg:w-1/2 mx-auto p-8 pb-48 md:pb-60 xl:pb-80 justify-items-center ">
          <h2 className=" card-title font-bold text-3xl text-white ">
            {" "}
            Product Details
          </h2>
          <p className=" text-center text-lg text-gray-300 pt-4">
            Explore the latest gadgets that will take your experience to the
            next level. From smart devices to the coolest accessories, we have
            it all!
          </p>
        </div>
      </div>
      {/* details  */}
      <div className="  bg-gray-100 -mb-16">
        <div className="z-50 relative w-5/6 md:w-2/3 -top-40 xl:-top-60 mx-auto rounded-xl bg-white p-4">
          <div className="xl:px-8 card lg:card-side mx-auto">
            <figure className="object-cover">
              <img
                src={product_image}
                alt={category}
                className="h-80 w-96  xl:w-[500px] xl:h-96 rounded-xl"
              />
            </figure>
            <div className="xl:px-16 lg:w-2/3 card-body bg-white mx-auto">
              <h1 className="font-bold text-2xl text-black">{product_title}</h1>
              <h2 className="text-black font-bold">Price : {price} $</h2>
              <div className=" border border-[#309C08] text-[#309C08] w-24 rounded-full">
                <p className="w-16 mx-auto">in Stoke</p>
              </div>
              <h2 className="font-bold text-md text-gray-500">
                Brand : {brand}
              </h2>
              <p>{description}</p>
              <h2 className="font-bold text-xl text-black">Specification : </h2>
              <div>
                {specification.map((specific, index) => (
                  <p key={index}>{specific}</p>
                ))}
              </div>
              <h3 className="font-bold text-xl flex items-center text-black">
                Rating <MdOutlineStarPurple500 />{" "}
              </h3>

              <span className=" flex items-center text-lg">
                <MdOutlineStarPurple500 />
                <MdOutlineStarPurple500 />
                <MdOutlineStarPurple500 />
                <MdOutlineStarPurple500 />
                <MdOutlineStarHalf />

                <button className="btn btn-ghost">{rating}</button>
              </span>
              {/*  */}
              <div className="text-gray-600 flex gap-1">
                <button
                  onClick={() => {
                    handleMarkAsCurt(id);
                  }}
                  className="detailss btn btn-ghost rounded-3xl btn-outline text-[#9538e2] p-2"
                >
                  <div className=" flex gap-2">
                    <p> Add To Cart</p>
                    <FaShoppingCart className="text-lg" />
                  </div>
                </button>
                <button
                  onClick={() => {
                    handleMarkAsWishList(id);
                  }}
                  className="detailss btn btn-ghost btn-circle btn-outline text-[#9538e2] p-1"
                >
                  <FaHeart className="text-lg" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
