import type { Company } from "../../company/Company"

export interface OrgUnit {
    id: number
    orgUnitType: string
    code: string
    name: string
    company?: Company
    address?: string
    contactPhone?: string
    headOfUnit?: string
    unitLogo?: string
    unitLogoUrl?: string
    province?: string
    commune?: string | null
    status?: string
  }