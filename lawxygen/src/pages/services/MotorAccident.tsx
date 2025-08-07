import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const MotorAccident = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.motorAccident} />;
};

export default MotorAccident;
