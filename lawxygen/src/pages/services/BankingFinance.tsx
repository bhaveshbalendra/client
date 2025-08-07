import { lawyerServiceData } from "@/data/lawyerServiceData";
import React from "react";
import LawyerServicePage from "./LawyerServicePage";

const BankingFinance = () => {
  return <LawyerServicePage serviceData={lawyerServiceData.bankingFinance} />;
};

export default BankingFinance;
