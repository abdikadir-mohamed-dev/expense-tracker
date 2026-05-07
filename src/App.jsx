import { useState } from 'react'
import ExpenseForm from './components/expense-form'
import SearchBar from './components/search-bar'
import ExpenseTable from './components/expense-table'




function App() {
  const [expenses, setExpenses] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
    
  const addExpense = (newExpense) => {
    setExpenses([...expenses, newExpense])
  }
  const filteredExpenses = expenses.filter(expense =>
    expense.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
    
      <h1 className="text-3xl font-bold mb-2 p-2">Expense Tracker</h1>
      <p className="text-gray-600 mb-2 p-2">Start taking control of your finances and life,record,<br></br>
        categorize and analyze your spending</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-3xl shadow-xl overflow-hidden">
      <ExpenseForm addExpense={addExpense} />
      </div>
      <div className="md:col-span-2 bg-white p-1 gap-4 rounded-lg shadow-md">
      <SearchBar setSearchTerm={setSearchTerm} />
      <ExpenseTable expenses={filteredExpenses} />
      
      </div>
      </div>
    </>
  )
}

export default App
