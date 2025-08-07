import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const TrademarkClassFinder = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.trademarkClassFinder} />
  );
};

export default TrademarkClassFinder;
