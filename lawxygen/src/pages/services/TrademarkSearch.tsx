import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const TrademarkSearch = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.trademarkSearch} />;
};

export default TrademarkSearch;
