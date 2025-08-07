import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const LabourService = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.labourService} />;
};

export default LabourService;
