import { CircleCheck } from "lucide-react";
import React from "react";

const PricingFeture = ({ feature }) => {
  console.log(feature);
  return (
    <p className="text-xl font-semibold flex gap-3">
      <CircleCheck></CircleCheck> {feature}
    </p>
  );
};

export default PricingFeture;
