import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const InternationalTrademark = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.internationalTrademark} />
  );
};

export default InternationalTrademark;
