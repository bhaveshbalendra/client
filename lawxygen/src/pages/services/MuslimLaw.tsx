import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const MuslimLaw = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.muslimLaw} />;
};

export default MuslimLaw;
