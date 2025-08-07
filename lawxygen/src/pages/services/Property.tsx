import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Property = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.property} />;
};

export default Property;
