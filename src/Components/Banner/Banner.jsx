import React from "react";
import { NavLink } from "react-router-dom";
import bannerImg from "../../assets/banner.jpg";

const Banner = () => {
  return (
    <div className=" card  ">
      <div className="border border-gray-500 rounded-xl ">
        <div className=" rounded-xl m-2 bg-[#9538E2] pb-24 md:pb-36 lg:pb-44 xl:pb-60">
          <div className="lg:w-4/5 mx-auto card-body items-center text-center ">
            <h2 className="card-title font-bold text-xl md:text-3xl lg:text-4xl xl:text-5xl text-white">
              {" "}
              Upgrade Your Tech Accessorize with Gadget Heaven Accessories!
            </h2>
            <p className=" text-gray-200 md:w-2/3">
              Explore the latest gadgets that will take your experience to the
              next level. From smart devices to the coolest accessories, we have
              it all!
            </p>
            <div className="card-actions justify-end">
              <div className="">
                <a className="btn  text-[#9538E2] bg-white" href="#gadgets">
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* img */}
      <div className="-mb-40 -top-24 md:-top-36 lg:-top-44 xl:-top-60  relative w-2/3 min-[2397px]:w-fit mx-auto m-4 border-2 border-white rounded-xl">
        <div className=" p-6 mx-auto">
          <img className=" rounded-xl" src={bannerImg} alt="banner" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
