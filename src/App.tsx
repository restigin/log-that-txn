import React from 'react'
import TransactionList from './components/TransactionList'
import AddTransaction from './components/AddTransaction'

export default function App() {
  return (
    <div className="min-h-screen p-4">
      <header className="flex items-center gap-3 mb-4">
        <div style={{background:'#0EA5A4'}} className="w-12 h-12 rounded flex items-center justify-center text-white font-bold">LI</div>
        <h1 className="text-2xl font-semibold">Log that txn</h1>
      </header>

      <main>
        <AddTransaction />
        <hr className="my-4" />
        <TransactionList />
      </main>
    </div>
  )
}
