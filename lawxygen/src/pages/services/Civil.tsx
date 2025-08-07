import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Civil = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.civil} />;
};

export default Civil;
