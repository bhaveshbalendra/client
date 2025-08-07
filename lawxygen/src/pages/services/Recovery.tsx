import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Recovery = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.recovery} />;
};

export default Recovery;
