import type { BaseInterface } from "./BaseInterface"
import type { TerritoryChannel } from "./TerritoryChannel"

export interface TerritoryRecord extends BaseInterface {
    key: string
    id?: number | string
    code?: string
    name?: string
    parent?: TerritoryRecord | null
    parentId?: number | null
    channel?: TerritoryChannel | null | string
    channels?: TerritoryChannel[]
    channelIds?: number[]
    territoryLevel: string
    territoryManager: string
    status: boolean
    territoryType?: string
  }