import React from "react";
import { useLoaderData } from "react-router-dom";
import Banner from "../Banner/Banner";
import Gadgets from "../Gadgets/Gadgets";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);

  return (
    <div>
      <div className="m-8 rounded-xl">
        <Banner></Banner>
      </div>
      <div className="container mx-auto">
        <Gadgets data={data}></Gadgets>
      </div>
    </div>
  );
};

export default Home;
