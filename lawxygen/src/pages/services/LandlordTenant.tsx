import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const LandlordTenant = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.landlordTenant} />;
};

export default LandlordTenant;
