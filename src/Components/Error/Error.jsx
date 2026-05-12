import React from "react";
import { NavLink } from "react-router-dom";

const Error = () => {
  return (
    <div className="bg-base-100">
      <title>Error 404</title>
      <div className=" mx-auto w-96 my-8 ">
        <h2 className="text-2xl">Page not Found </h2>
        <h2 className="text-xl">Status: 404 </h2>
        <NavLink to={`/`}>
          <button className=" btn btn-outline my-4"> Go back to Home</button>
        </NavLink>
      </div>
    </div>
  );
};

export default Error;
