import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Criminal = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.criminal} />;
};

export default Criminal;
