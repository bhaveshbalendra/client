import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const HsnCodeFinder = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.hsnCodeFinder} />;
};

export default HsnCodeFinder;
