import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const MedicalNegligence = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.medicalNegligence} />
  );
};

export default MedicalNegligence;
