import { Suspense, useEffect, useState } from "react";
import { data } from "react-router-dom";
import Gadget from "../Gadget/Gadget";
import { MdOutlineSentimentDissatisfied } from "react-icons/md";
const Gadgets = ({ data }) => {
  // const [allGadgets, setGadgets] = useState([]);
  // useEffect(() => {
  //   fetch("gadgets.json")
  //     .then((res) => res.json())
  //     .then((data) => setGadgets(data));
  //   // .then((data) => console.log(data)); // ei line diye test korte gele up line hide korte hbe.
  // }, []);
  // const gadgetsAllData = fetch("gadgets.json").then((res) => res.json());
  //
  // const {category}=gadget;
  //   const categorys =()=>{
  //     category.map{}
  // }
  const [selected, setSelected] = useState("All Product");
  const categories = [
    "All Product",
    "Laptops",
    "Phones",
    "Accessories",
    "Smart Watches",
    "MacBook",
    "iPhone",
  ];
  const filterData =
    selected === "All Product"
      ? data
      : data.filter((selectedData) => selectedData.category === selected);

  return (
    <div id="gadgets" className=" md:mx-4 lg:mx-0">
      <h2 className="font-bold text-5xl text-center text-black pt-16 md:py-4 lg:w-3/4 xl:w-2/3 mx-auto border-b-2">
        {" "}
        Explore Cutting-Edge Gadgets
      </h2>
      <div className="md:grid grid-cols-12 gap-2 md:gap-4 mt-16">
        {/* category */}
        <div className=" card col-span-3 xl:col-span-2 border-r p-3 m-4 md:m-2 md:sticky top-0 shadow-xl max-h-[450px]  overflow-y-auto">
          <div className={`grid grid-cols-1 lg:p-4 gap-2  `}>
            {categories.map((ctgry) => (
              <button
                key={ctgry}
                onClick={() => setSelected(ctgry)}
                className={`btn btn-outline rounded-3xl ${
                  selected === ctgry
                    ? "bg-purple-600 text-white border-none"
                    : "btn-outline"
                }`}
              >
                {ctgry}{" "}
              </button>
            ))}
          </div>
        </div>
        {/* gadget */}
        <div className="col-span-9 xl:col-span-10 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-8">
            <Suspense fallback={<span> Loading...</span>}>
              {filterData.length === 0 ? (
                <div className=" col-span-full py-10 justify-items-center">
                  <MdOutlineSentimentDissatisfied className="text-6xl"></MdOutlineSentimentDissatisfied>
                  <h2 className="text-3xl md:text-4xl lg:text-6xl">
                    No products found
                  </h2>
                </div>
              ) : (
                filterData.map((gadget) => (
                  <Gadget key={gadget.product_id} gadget={gadget}></Gadget>
                ))
              )}
            </Suspense>
          </div>
        </div>{" "}
      </div>
    </div>
  );
};

export default Gadgets;
