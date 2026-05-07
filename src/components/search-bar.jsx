import React from 'react'


 function SearchBar({SearchTerm, setSearchTerm}) {
  return (
    <input 
      type="text" 
      placeholder="Search expenses..." 
      className="w-1/3 border rounded-lg p-2 mb-6 border-gray-300 bg-gray-100" 
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  )
}

export default SearchBar
