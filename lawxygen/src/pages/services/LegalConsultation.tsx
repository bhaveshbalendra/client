import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const LegalConsultation = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.legalConsultation} />
  );
};

export default LegalConsultation;
