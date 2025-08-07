import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const WillsTrusts = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.willsTrusts} />;
};

export default WillsTrusts;
