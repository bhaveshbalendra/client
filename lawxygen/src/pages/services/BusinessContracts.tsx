import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const BusinessContracts = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.businessContracts} />
  );
};

export default BusinessContracts;
