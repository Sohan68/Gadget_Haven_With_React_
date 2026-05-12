import "./Gadget.css";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Gadget = ({ gadget }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { product_id, product_title, product_image, price, category } = gadget;
  return (
    <div className="">
      <div className="card text-black  w-full p-2 shadow-xl ">
        <figure className=" px-2 pt-2 h-48 md:h-56">
          <img src={product_image} alt={category} className="rounded-xl" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{product_title} </h2>
          <p>{price} $</p>
          <div className="card-actions">
            <NavLink
              className="detailss btn btn-outline text-[#9538E2]"
              to={`/details/${product_id}`}
            >
              Details
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gadget;
