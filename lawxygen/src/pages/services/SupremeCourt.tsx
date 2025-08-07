import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const SupremeCourt = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.supremeCourt} />;
};

export default SupremeCourt;
