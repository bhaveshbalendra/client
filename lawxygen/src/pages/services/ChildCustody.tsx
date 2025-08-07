import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const ChildCustody = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.childCustody} />;
};

export default ChildCustody;
