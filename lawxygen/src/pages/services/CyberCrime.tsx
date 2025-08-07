import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const CyberCrime = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.cyberCrime} />;
};

export default CyberCrime;
