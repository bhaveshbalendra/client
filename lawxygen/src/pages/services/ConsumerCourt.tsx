import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const ConsumerCourt = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.consumerCourt} />;
};

export default ConsumerCourt;
