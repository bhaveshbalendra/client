import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const GstLoginPortal = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.gstLoginPortal} />;
};

export default GstLoginPortal;
