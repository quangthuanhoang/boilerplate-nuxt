import type { InvestorStakes } from "../territory/interface/InvestorStakes";
import type { BaseInterface } from "../territory/interface/BaseInterface";

export interface Company extends BaseInterface {
    companyId: number
    companyName: string
    companyCode: string
    companyTaxCode: string
    companyAddress: string
}