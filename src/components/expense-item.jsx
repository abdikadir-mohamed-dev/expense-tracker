import React from 'react'
function ExpenseItem({ expense }) {
  return (
    <tr>
      <td className="border p-2">{expense.name}</td>
      <td className="border p-2">{expense.description}</td>
      <td className="border p-2">{expense.category}</td>
      <td className="border p-2">${expense.amount}</td>
      <td className="border p-2">{expense.date}</td>
    </tr>
  )
}

export default ExpenseItem




 