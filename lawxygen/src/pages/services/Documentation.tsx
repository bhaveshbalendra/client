import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Documentation = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.documentation} />;
};

export default Documentation;
