import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Startup = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.startup} />;
};

export default Startup;
