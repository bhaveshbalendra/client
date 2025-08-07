import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Insurance = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.insurance} />;
};

export default Insurance;
