import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const ChequeBounce = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.chequeBounce} />;
};

export default ChequeBounce;
