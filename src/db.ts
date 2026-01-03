import Dexie, { Table } from 'dexie'
import { Transaction } from './models'

export class AppDB extends Dexie {
  transactions!: Table<Transaction, number>

  constructor() {
    super('LogThatTxnDB')
    this.version(1).stores({
      transactions: '++id, date, amount, currency, account, category, payee'
    })
  }
}

export const db = new AppDB()
