import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const DesignRegistration = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.designRegistration} />
  );
};

export default DesignRegistration;
