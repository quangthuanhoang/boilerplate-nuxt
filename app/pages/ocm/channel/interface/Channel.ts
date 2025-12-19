import type { BaseInterface } from "../../territory/interface/BaseInterface"

export interface Channel extends BaseInterface {
    channelId: number
    code: string
    name: string
    description?: string
    status: number
  }