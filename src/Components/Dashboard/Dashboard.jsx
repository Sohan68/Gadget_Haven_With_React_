import React, { useEffect, useState } from "react";
import { NavLink, useLoaderData } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { FaSortAmountDown } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import {
  clearCart,
  getStoreGadget,
  getStoreGadgetWishList,
  removeFromStore,
  removeFromWishList,
} from "../Utility/Utility";
import Gadget from "../Gadget/Gadget";
import CartWish from "../CartWish/CartWish";
import WishList from "../CartWish/WishList";
import { toast } from "react-toastify";

const Dashboard = () => {
  const data = useLoaderData();

  const [addToCurt, setaddToCurt] = useState([]);
  useEffect(() => {
    const storedGadgetData = getStoreGadget();
    const convertStoredGadget = storedGadgetData.map((id) => parseInt(id));
    const mycurtList = data.filter((gadget) =>
      convertStoredGadget.includes(gadget.product_id),
    );
    setaddToCurt(mycurtList);
  }, [data]);
  // total tk cart list
  const totalCost = addToCurt.reduce((sum, item) => sum + item.price, 0);
  // remove cartlist
  const handleRemove = (id) => {
    removeFromStore(id);
    const updatecard = addToCurt.filter((item) => item.product_id !== id);
    setaddToCurt(updatecard);
  };
  // sort cart list
  const [sort, setSort] = useState("");
  const handleSort = (type) => {
    setSort(type);
    if (type === "price") {
      const sortByPrice = [...addToCurt].sort((a, b) => b.price - a.price);
      setaddToCurt(sortByPrice);
    }
  };
  const [finalTotal, setFinalTotal] = useState(0);
  const handlePurchase = () => {
    if (addToCurt.length === 0) {
      toast.warning("Your cart is Empty !");
      return;
    }
    setFinalTotal(totalCost);
    clearCart();
    setaddToCurt([]);
    document.getElementById("my_modal_5").showModal();
  };
  // WishList
  const [addToWishlist, setaddToWishList] = useState([]);
  useEffect(() => {
    const storedGadgetData = getStoreGadgetWishList();
    const convertStoredGadget = storedGadgetData.map((id) => parseInt(id));
    const myWishList = data.filter((gadget) =>
      convertStoredGadget.includes(gadget.product_id),
    );
    setaddToWishList(myWishList);
  }, [data]);
  // remove wishlist

  const handleRemoveWishList = (id) => {
    removeFromWishList(id);
    const updatecard = addToWishlist.filter((item) => item.product_id !== id);
    setaddToWishList(updatecard);
  };

  return (
    <div className="-mb-16">
      <Tabs>
        <div className=" bg-[#9538E2] ">
          <div className="md:w-3/5 lg:w-1/2 mx-auto p-8  justify-items-center ">
            <h2 className=" card-title font-bold text-3xl text-white ">
              {" "}
              Dashboard
            </h2>
            <p className=" text-center text-lg text-gray-300 pt-4">
              Explore the latest gadgets that will take your experience to the
              next level. From smart devices to the coolest accessories, we have
              it all!
            </p>

            {/* others style */}
            {/* <div className="space-x-2 pt-8">
            <NavLink
              to={`/`}
              className="btn btn-outline rounded-3xl bg-white text-[#9538E2]"
            >
              Add To Curt
            </NavLink>
            <NavLink to={`/`} className="btn btn-outline rounded-3xl">
              Wish List
            </NavLink>
          </div> */}
          </div>
          {/* btn  */}
          <div className="space-x-2 py-8 flex justify-center">
            <TabList className="flex gap-4">
              <Tab className="btn rounded-3xl btn-outline text-white">Cart</Tab>

              <Tab className="btn rounded-3xl btn-outline text-white">
                Wishlist
              </Tab>
            </TabList>
          </div>
        </div>
        {/* tabs */}
        <div className="bg-gray-100">
          {/* Content */}
          <div className="w-11/12 md:w-3/4 rounded-lg mx-auto py-8">
            <TabPanel className={`space-y-4`}>
              <div className=" py-4 text-black md:flex flex-row justify-between items-center space-y-2">
                <div className="w-full md:flex flex-row justify-between items-center gap-4 py-2">
                  <h2 className="w-1/5 mx-auto md:mx-0 text-center text-2xl lg:text-3xl font-bold border-b-2">
                    Cart
                  </h2>
                  <h2 className=" text-center text-xl md:text-2xl lg:text-3xl ">
                    Total Cost : {totalCost} ${" "}
                  </h2>
                </div>
                <div className="w-full flex flex-row gap-2 items-center justify-center md:justify-end ">
                  <button
                    onClick={() => {
                      handleSort("price");
                    }}
                    className="btn btn-outline text-[#9538e2] "
                  >
                    Sort By Prices <FaSortAmountDown />
                  </button>

                  {/* Open the modal using document.getElementById('ID').showModal() method */}
                  <button
                    className="btn bg-[#9538e2] text-white "
                    onClick={() => {
                      handlePurchase();
                    }}
                  >
                    Purchase
                  </button>
                  <dialog
                    id="my_modal_5"
                    className="modal modal-bottom sm:modal-middle "
                  >
                    <div className="modal-box bg-white text-center ">
                      <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-2" />
                      <h3 className="font-bold text-2xl pb-2 border-b-2 inline-block">
                        Payment Successfully
                      </h3>

                      <p className="py-4 text-xl ">Thanks for Purchasing .</p>
                      <p> Total: {finalTotal} $ </p>
                      <div className="modal-action flex justify-center">
                        <form method="dialog">
                          <button className="btn btn-ghost bg-slate-300">
                            Close
                          </button>
                        </form>
                      </div>
                    </div>
                  </dialog>
                </div>
              </div>
              {addToCurt.map((item) => (
                <CartWish
                  key={item.product_id}
                  gadget={item}
                  onRemove={handleRemove}
                ></CartWish>
              ))}
            </TabPanel>
            <TabPanel className={`space-y-4`}>
              <div>
                <h2 className="text-2xl font-bold text-black">Wish List</h2>
              </div>
              {addToWishlist.map((item) => (
                <WishList
                  key={item.product_id}
                  gadget={item}
                  onRemove={handleRemoveWishList}
                ></WishList>
              ))}
            </TabPanel>
          </div>
        </div>
      </Tabs>
    </div>
  );
};

export default Dashboard;
