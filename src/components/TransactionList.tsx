import React, { useEffect, useState } from 'react'
import { db } from '../db'
import { Transaction } from '../models'

export default function TransactionList() {
  const [transactions, setTransactions] = useState<Transaction[]>([])

  useEffect(()=> {
    db.transactions.orderBy('date').reverse().toArray().then(setTransactions)
  }, [])

  async function remove(id?: number) {
    if (!id) return
    await db.transactions.delete(id)
    setTransactions(transactions.filter(t=>t.id!==id))
  }

  return (
    <section>
      <h2 className="text-lg font-medium mb-2">Transactions</h2>
      <ul>
        {transactions.map(t => (
          <li key={t.id} className="flex justify-between items-center p-2 border-b">
            <div>
              <div className="font-semibold">{t.payee || t.category || '—'}</div>
              <div className="text-sm text-gray-600">{new Date(t.date).toLocaleString()} · {t.account} · {t.currency}</div>
            </div>
            <div className="text-right">
              <div className="font-medium">{t.amount.toLocaleString()} {t.currency}</div>
              <button onClick={()=>remove(t.id)} className="text-sm text-red-600 mt-1">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
