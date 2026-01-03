import React, { useState } from 'react'
import { db } from '../db'
import { Transaction } from '../models'
import { parseTransactionFromText } from '../utils/smsParser'

export default function AddTransaction() {
  const [textPaste, setTextPaste] = useState('')

  async function handlePasteParse() {
    const parsed = parseTransactionFromText(textPaste)
    if (!parsed) {
      alert('No amount detected. Try again or add manually.')
      return
    }
    const tx: Transaction = {
      date: parsed.date ?? new Date().toISOString(),
      amount: parsed.amount,
      currency: parsed.currency ?? 'PHP',
      account: parsed.account ?? 'Unknown',
      payee: parsed.payee ?? parsed.merchant ?? '',
      category: parsed.category ?? ''
    }
    await db.transactions.add(tx)
    setTextPaste('')
    window.location.reload()
  }

  return (
    <section>
      <h2 className="text-lg font-medium mb-2">Add Transaction (Quick paste from SMS)</h2>
      <textarea value={textPaste} onChange={e=>setTextPaste(e.target.value)} rows={3} className="w-full p-2 border rounded" placeholder="Paste SMS here"></textarea>
      <div className="flex gap-2 mt-2">
        <button onClick={handlePasteParse} className="px-3 py-1 rounded bg-teal-500 text-white">Parse & Add</button>
      </div>
    </section>
  )
}
