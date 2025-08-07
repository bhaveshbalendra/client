import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const InternationalLaw = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.internationalLaw} />;
};

export default InternationalLaw;
