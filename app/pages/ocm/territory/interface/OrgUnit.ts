import type { TerritoryChannel } from "./TerritoryChannel"
import type { TerritoryCompany } from "./TerritoryCompany"
import type { TerritoryDto } from "./TerritoryDto"

export interface OrgUnit {
    id: number
    orgUnitType: string
    code: string
    name: string
    company?: TerritoryCompany
    channel?: TerritoryChannel
    territory?: TerritoryDto
    address?: string
    contactPhone?: string
    headOfUnit?: string
    unitLogo?: string
    unitLogoUrl?: string
    province?: string
    commune?: string | null
    status?: string
  }