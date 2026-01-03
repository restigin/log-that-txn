export type CurrencyCode = string

export interface Transaction {
  id?: number
  date: string // ISO
  amount: number
  currency: CurrencyCode
  account: string
  category?: string
  payee?: string
  note?: string
  metadata?: Record<string, any>
}
