import { useEffect, useState } from "react"
import {
  TransactionDetails,
  type TransactionDetailsProps,
} from "./components/TransactionDetails/TransactionDetails"
import { TransactionForm } from "./components/TransactionForm/TransactionForm"

function App() {
  const [transactions, setTransactions] = useState<TransactionDetailsProps>([])

  const TRANSACTIONS_API = "http://localhost:4000"

  const fetchTransactions = async () => {
    try {
      const response = await fetch(`${TRANSACTIONS_API}/transactions`)
      const data = await response.json()
      setTransactions(data)
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [])

  const handleCreateTransaction = async (
    transaction: TransactionDetailsProps,
  ) => {
    try {
      const response = await fetch(`${TRANSACTIONS_API}/transactions`, {
        method: "POST",
        body: JSON.stringify(transaction),
      })

      if (response.ok) {
        const createdTransaction = await response.json()
        setTransactions((prev) => [...prev, createdTransaction])
      }
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  return (
    <>
      <h1>Submit Transaction</h1>
      <TransactionForm onSubmit={handleCreateTransaction} />
      <TransactionDetails transactions={transactions} />
    </>
  )
}

export default App
