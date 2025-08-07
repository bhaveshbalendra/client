import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const GstRegistration = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.gstRegistration} />;
};

export default GstRegistration;
