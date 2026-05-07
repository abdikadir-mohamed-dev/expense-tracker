import React from 'react'

 function ExpenseForm({addExpense}) {
  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    category: '',
    amount: '',
    date: ''
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    addExpense(formData)
    setFormData({
      name: '',
      description: '',
      category: '',
      amount: '',
      date: ''
    })
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-gray-100 p-3 rounded-3xl">
      <h2 className="text-xl font-bold mb-4">Add Expense</h2>
      <p className="text-gray-600 mb-4">Enter your expense details below:</p>
      <input
        className="w-full border rounded-lg p-2  border-gray-300"
        type="text"
        name="name"
        placeholder="Enter expense name"
        value={formData.name}
        onChange={handleChange}
      />
      <input
        className="w-full border rounded-lg p-2  border-gray-300"
        type="text"
        name="description"
        placeholder="Enter expense description"
        value={formData.description}
        onChange={handleChange}
      />
      <input
        className="w-full border rounded-lg p-2  border-gray-300"
        type="text"
        name="category"
        placeholder="Enter expense category"
        value={formData.category}
        onChange={handleChange}
      />
      <input
        className="w-full border rounded-lg p-2  border-gray-300"
        type="number"
        name="amount"
        placeholder="Enter expense amount"
        value={formData.amount}
        onChange={handleChange}
      />
      <input
        className="w-full border rounded-lg p-2  border-gray-300"
        type="date"
        name="date"
        placeholder="Enter expense date"
        value={formData.date}
        onChange={handleChange}
      />
      <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200">
        Submit
      </button>
    </form>
  )
}

export default ExpenseForm
