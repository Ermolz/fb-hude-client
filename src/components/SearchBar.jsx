import React, { useState } from 'react'

function SearchBar({ onSearch, onFilterChange, onSortChange, onItemsPerPageChange, currentFilter, currentSort, currentOrder, itemsPerPage }) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    onSearch(searchQuery)
  }

  const handleFilterChange = (e) => {
    onFilterChange(e.target.value)
  }

  const handleSortChange = (e) => {
    const field = e.target.value
    onSortChange(field, currentOrder)
  }

  const handleOrderChange = (e) => {
    const order = e.target.value
    onSortChange(currentSort, order)
  }

  const handleItemsPerPageChange = (e) => {
    onItemsPerPageChange(parseInt(e.target.value))
  }

  const clearSearch = () => {
    setSearchQuery('')
    onSearch('')
  }

  return (
    <div className="row mb-4">
      <div className="col-12">
        <div 
          className="card shadow-sm mb-4" 
          style={{ 
            border: 'none',
            borderRadius: '20px',
            background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
          }}
        >
          <div className="card-body p-4">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="input-group input-group-lg">
                <span 
                  className="input-group-text border-0" 
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '15px 0 0 15px'
                  }}
                >
                </span>
                <input
                  type="text"
                  className="form-control border-0"
                  placeholder="Search by title, author, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ 
                    borderRadius: '0',
                    background: '#f8f9fa',
                    fontSize: '1.1rem'
                  }}
                />
                <button 
                  className="btn border-0 fw-semibold" 
                  type="submit"
                  style={{ 
                    background: 'linear-gradient(45deg, #28a745, #20c997)',
                    color: 'white',
                    padding: '0.75rem 1.5rem'
                  }}
                >
                  Search
                </button>
                <button 
                  className="btn border-0 fw-semibold" 
                  type="button"
                  onClick={clearSearch}
                  style={{ 
                    background: 'linear-gradient(45deg, #6c757d, #868e96)',
                    color: 'white',
                    borderRadius: '0 15px 15px 0',
                    padding: '0.75rem 1.5rem'
                  }}
                >
                  Clear
                </button>
              </div>
            </form>

            <div className="row g-3">
              <div className="col-md-3">
                <div className="d-flex align-items-center mb-2">
                  <label className="form-label fw-semibold mb-0" style={{ color: '#495057' }}>
                    Filter by Status
                  </label>
                </div>
                <select 
                  className="form-select border-0 shadow-sm" 
                  value={currentFilter} 
                  onChange={handleFilterChange}
                  style={{ 
                    borderRadius: '15px',
                    background: '#f8f9fa',
                    padding: '0.75rem 1rem'
                  }}
                >
                  <option value="all">All Books</option>
                  <option value="available">Available</option>
                  <option value="borrowed">Borrowed</option>
                </select>
              </div>
              <div className="col-md-3">
                <div className="d-flex align-items-center mb-2">
                  <label className="form-label fw-semibold mb-0" style={{ color: '#495057' }}>
                    Sort by
                  </label>
                </div>
                <select 
                  className="form-select border-0 shadow-sm" 
                  value={currentSort} 
                  onChange={handleSortChange}
                  style={{ 
                    borderRadius: '15px',
                    background: '#f8f9fa',
                    padding: '0.75rem 1rem'
                  }}
                >
                  <option value="title">Title</option>
                  <option value="author">Author</option>
                  <option value="year">Year</option>
                  <option value="borrowedCount">Popularity</option>
                </select>
              </div>
              <div className="col-md-3">
                <div className="d-flex align-items-center mb-2">
                  <label className="form-label fw-semibold mb-0" style={{ color: '#495057' }}>
                    Order
                  </label>
                </div>
                <select 
                  className="form-select border-0 shadow-sm" 
                  value={currentOrder} 
                  onChange={handleOrderChange}
                  style={{ 
                    borderRadius: '15px',
                    background: '#f8f9fa',
                    padding: '0.75rem 1rem'
                  }}
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
              <div className="col-md-3">
                <div className="d-flex align-items-center mb-2">
                  <label className="form-label fw-semibold mb-0" style={{ color: '#495057' }}>
                    Items per page
                  </label>
                </div>
                <select 
                  className="form-select border-0 shadow-sm" 
                  value={itemsPerPage} 
                  onChange={handleItemsPerPageChange}
                  style={{ 
                    borderRadius: '15px',
                    background: '#f8f9fa',
                    padding: '0.75rem 1rem'
                  }}
                >
                  <option value="10">10 per page</option>
                  <option value="20">20 per page</option>
                  <option value="50">50 per page</option>
                  <option value="100">100 per page</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBar
