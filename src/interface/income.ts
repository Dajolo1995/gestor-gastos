import type { Period } from "./period"

export interface income {

    id: string
    name: string
    type: string
    value: number
    period: Period
    date: string 
    account: number

}


export interface IncomeType {
    id: string  
    name: string
    description: string
}

