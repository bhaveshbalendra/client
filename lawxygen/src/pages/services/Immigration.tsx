import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Immigration = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.immigration} />;
};

export default Immigration;
