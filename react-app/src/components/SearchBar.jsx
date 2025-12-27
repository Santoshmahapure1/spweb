import { useState } from 'react'
import './SearchBar.css'

function SearchBar({ onSearch, placeholder = 'Search news, teams, matches...' }) {
  const [value, setValue] = useState('')

  const handleChange = (e) => {
    const v = e.target.value
    setValue(v)
    onSearch && onSearch(v)
  }

  const clear = () => {
    setValue('')
    onSearch && onSearch('')
  }

  return (
    <div className="searchbar">
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Search"
      />
      {value ? (
        <button className="search-clear" onClick={clear} aria-label="Clear search">✕</button>
      ) : (
        <span className="search-icon">🔍</span>
      )}
    </div>
  )
}

export default SearchBar
