import type { Company } from "../../company/Company";
import type { InvestorStakes } from "./InvestorStakes";

export interface TerritoryCompany extends Company {
    investorStakes?: InvestorStakes[]
}