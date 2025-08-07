import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const Divorce = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.divorce} />;
};

export default Divorce;
