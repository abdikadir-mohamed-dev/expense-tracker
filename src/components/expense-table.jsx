import React from 'react'
import ExpenseItem from './expense-item'
 
 function ExpenseTable( { expenses } ) {
  return (
    <table className="w-full border">
        <thead>
            <tr className="bg-black text-white">
                <th className="border p-2">Expense</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Category</th>
                <th className="border p-2">Amount</th>
                <th className="border p-2">Date</th>
            </tr>
        </thead>
        <tbody>
            {expenses.map((expense, index) => (
                <ExpenseItem key={index} expense={expense} />
            ))}
        </tbody>
    </table>
  )
}
export default ExpenseTable
