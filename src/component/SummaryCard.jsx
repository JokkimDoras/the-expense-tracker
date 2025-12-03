import { useContext,useState } from "react"
import { TransactionContext } from "../context/TransactionContext"

export default function SummaryCard () {

    const { list } = useContext(TransactionContext);
    const profit = list
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const used = list
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + Number(item.amount), 0);
    return <div className="summary-header">
        <div className="income">
     <h5>Income</h5>
     <h2>₹{profit}</h2>
        </div>
        <div className="expenses">
            <h5>Expenses</h5>
            <h2>₹{used}</h2>
            </div>
    </div>
}