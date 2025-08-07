import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const TrademarkCopyright = () => {
  return (
    <LawyerServicePage serviceData={lawyerServiceData.trademarkCopyright} />
  );
};

export default TrademarkCopyright;
