import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const FamilyDispute = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.familyDispute} />;
};

export default FamilyDispute;
