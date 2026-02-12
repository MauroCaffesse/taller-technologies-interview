const express = require("express")

const app = express()
app.use(express.json())

const isValidAmount = (amount) => {
  return Number.isFinite(amount) && amount > 0
}

const transactions = []
let nextId = 1

app.post("/transactions", (req, res) => {
  const amount =
    typeof req.body?.amount === "number"
      ? req.body.amount
      : Number(req.body?.amount)

  const description =
    typeof req.body?.description === "string" ? req.body.description.trim() : ""

  if (!isValidAmount(amount)) {
    return res.status(400).json({ error: "amount must be a number and > 0" })
  }

  if (!description) {
    return res.status(400).json({ error: "description is required" })
  }

  const newTransaction = {
    id: String(nextId++),
    amount,
    description,
  }

  transactions.push(newTransaction)
  return res.status(201).json(newTransaction)
})

app.get("/transactions", (_req, res) => {
  return res.json(transactions)
})

const PORT = 4000

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`)
})
