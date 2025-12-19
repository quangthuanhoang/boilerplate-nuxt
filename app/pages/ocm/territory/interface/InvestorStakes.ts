import type { InvestorCompany } from "./InvestorCompany";
import type { InvestorIndividual } from "./InvestorIndividual";

export interface InvestorStakes {
    stakeId: number
    investorCompany: InvestorCompany
    investorIndividual: InvestorIndividual
    percentage: number
  }