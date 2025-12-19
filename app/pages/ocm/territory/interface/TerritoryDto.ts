import type { BaseInterface } from "./BaseInterface";
import type { TerritoryChannel } from "./TerritoryChannel";

export interface TerritoryDto extends BaseInterface{
    id: number
    parent: string | null
    channels: TerritoryChannel[] | null
    territoryType: string
    territoryManager: string
    code: string
    name: string
    status: number
  }