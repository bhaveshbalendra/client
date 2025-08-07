import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Arbitration = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.arbitration} />;
};

export default Arbitration;
