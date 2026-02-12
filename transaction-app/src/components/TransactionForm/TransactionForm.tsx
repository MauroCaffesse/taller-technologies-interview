import { useState } from "react"

interface TransactionFormProps {
  onSubmit: (data: { amount: number; description: string }) => Promise<void>
}

export const TransactionForm = ({ onSubmit }: TransactionFormProps) => {
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const parsed = Number(amount)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      alert("Invalid amount")
      return
    }

    if (!description.trim()) {
      alert("Description required")
      return
    }

    setLoading(true)
    try {
      await onSubmit({
        amount: parsed,
        description: description.trim(),
      })

      setAmount("")
      setDescription("")
    } catch {
      alert("Error submitting transaction")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />

      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  )
}
