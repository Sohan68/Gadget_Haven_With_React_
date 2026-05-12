import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import "./Navber.css";
import { getStoreGadget, getStoreGadgetWishList } from "../Utility/Utility";

const Navber = () => {
  const [cartCount, setCartCount] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  useEffect(() => {
    const updateCounts = () => {
      setCartCount(getStoreGadget().length);
      setWishCount(getStoreGadgetWishList().length);
    };
    updateCounts();
    window.addEventListener("cartUpdated", updateCounts);
    return () => window.addEventListener("cartUpdated", updateCounts);
  }, []);
  return (
    <div className="md:w-5/6 mx-auto">
      <div className="navbar ">
        <div className=" navbar-start -left-4 relative">
          <div className="dropdown md:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-gray-200 text-black rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
              <NavLink
                onClick={(e) => e.target.blur()}
                className={`btn btn-ghost`}
                to="/"
              >
                Home
              </NavLink>
              <NavLink
                onClick={(e) => e.target.blur()}
                className={`btn btn-ghost`}
                to="/Statistics"
              >
                Statistics
              </NavLink>
              <NavLink
                onClick={(e) => e.target.blur()}
                className={`btn btn-ghost`}
                to="/Dashboard"
              >
                Dashboard
              </NavLink>
            </ul>
          </div>
          <div className="btn -left-4 relative btn-ghost text-xl text-[#9538e2] font-bold">
            Gadget Heaven{" "}
          </div>
        </div>
        <nav className="navbar-center text-black md:gap-2 hidden md:flex">
          <NavLink className={`btn btn-ghost  text-lg`} to="/">
            Home
          </NavLink>
          <NavLink className={`btn btn-ghost  text-lg`} to="/Statistics">
            Statistics
          </NavLink>
          <NavLink className={`btn btn-ghost  text-lg`} to="/Dashboard">
            Dashboard
          </NavLink>
        </nav>
        <div className="navbar-end  text-gray-600 gap-1">
          <button className="btn btn-ghost btn-circle border border-gray-600 p-1">
            <div className="indicator">
              <FaShoppingCart className="text-lg" />
              <span className="pl-2 indicator-item text-xl">{cartCount} </span>
            </div>
          </button>
          <button className="btn btn-ghost btn-circle border border-gray-600 p-1">
            <div className="indicator">
              <FaHeart className="text-lg" />
              <span className="pl-2 indicator-item text-xl">{wishCount} </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navber;
