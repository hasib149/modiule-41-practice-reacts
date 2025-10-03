import React from "react";
import PricingFeture from "./PricingFeture";

const Pricing = ({ item }) => {
  //   console.log(item);
  const { name, price, description, features } = item;
  return (
    <div className="">
      <div className=" p-4 bg-amber-600 rounded-2xl shadow-2xl ">
        <div className="text-amber-50 space-y-3">
          <h2 className="text-6xl">{name}</h2>
          <h2 className="text-3xl font-semibold">{price}</h2>
        </div>
        <div className="bg-amber-400 p-4 mt-16 rounded-2xl space-y-4">
          <h2 className="text-3xl">{description}</h2>
          {features.map((feature, index) => {
            return (
              <div className="">
                <PricingFeture key={index} feature={feature}></PricingFeture>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
