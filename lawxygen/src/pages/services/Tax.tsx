import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Tax = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.tax} />;
};

export default Tax;
