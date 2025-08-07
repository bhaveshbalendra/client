import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Corporate = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.corporate} />;
};

export default Corporate;
