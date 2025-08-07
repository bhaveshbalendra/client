import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const ArmedForcesTribunal = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.armedForcesTribunal} />
  );
};

export default ArmedForcesTribunal;
