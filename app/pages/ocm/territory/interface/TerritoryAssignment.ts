import type { TerritoryDto } from "./TerritoryDto";
import type { OrgUnit } from "./OrgUnit";

export interface TerritoryAssignment {
    id: number
    territory: TerritoryDto
    orgUnit: OrgUnit
    status: number
  }