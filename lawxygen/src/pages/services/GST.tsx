import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const GST = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.gst} />;
};

export default GST;
