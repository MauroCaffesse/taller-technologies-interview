export interface TransactionDetailsProps {
  transactions:
    | {
        id: string
        amount: number
        description: string
      }[]
    | []
}

export const TransactionDetails = ({
  transactions,
}: TransactionDetailsProps) => {
  if (!transactions.length) return <p>No transactions yet.</p>

  return (
    <ul>
      {transactions.map((tx) => (
        <li key={tx.id}>
          <strong>{tx.amount}</strong> — {tx.description}
        </li>
      ))}
    </ul>
  )
}
