import React, { use } from "react";
import Pricing from "./Pricing";

const Main = ({ fetchData }) => {
  const useData = use(fetchData);

  return (
    <div>
      <h2 className="text-5xl font-medium text-center mt-16 mb-20">
        Get Our Membership
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {useData.map((item) => {
          return <Pricing key={item.id} item={item}></Pricing>;
        })}
      </div>
    </div>
  );
};

export default Main;
