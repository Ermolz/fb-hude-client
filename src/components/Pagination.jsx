import React from 'react'

function Pagination({ currentPage, totalPages, onPageChange, totalItems, itemsPerPage }) {
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const startPage = Math.max(1, currentPage - 2)
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
      
      if (startPage > 1) {
        pages.push(1)
        if (startPage > 2) {
          pages.push('...')
        }
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
      
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...')
        }
        pages.push(totalPages)
      }
    }
    
    return pages
  }

  if (totalPages <= 1) {
    return null
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
      <div className="text-muted">
        Showing {startItem}-{endItem} of {totalItems} books
      </div>
      
      <nav aria-label="Pagination">
        <ul className="pagination mb-0">
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link border-0 fw-semibold"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
              style={{
                background: currentPage === 1 ? '#f8f9fa' : 'linear-gradient(45deg, #667eea, #764ba2)',
                color: currentPage === 1 ? '#6c757d' : 'white',
                borderRadius: '10px',
                margin: '0 2px',
                padding: '0.5rem 0.75rem',
                transition: 'all 0.3s ease'
              }}
            >
              First
            </button>
          </li>
          
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button
              className="page-link border-0 fw-semibold"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                background: currentPage === 1 ? '#f8f9fa' : 'linear-gradient(45deg, #667eea, #764ba2)',
                color: currentPage === 1 ? '#6c757d' : 'white',
                borderRadius: '10px',
                margin: '0 2px',
                padding: '0.5rem 0.75rem',
                transition: 'all 0.3s ease'
              }}
            >
              Previous
            </button>
          </li>

          {getPageNumbers().map((page, index) => (
            <li key={index} className="page-item">
              {page === '...' ? (
                <span 
                  className="page-link border-0 fw-semibold"
                  style={{
                    background: 'transparent',
                    color: '#6c757d',
                    borderRadius: '10px',
                    margin: '0 2px',
                    padding: '0.5rem 0.75rem'
                  }}
                >
                  ...
                </span>
              ) : (
                <button
                  className="page-link border-0 fw-semibold"
                  onClick={() => onPageChange(page)}
                  style={{
                    background: currentPage === page 
                      ? 'linear-gradient(45deg, #ff6b6b, #ff8e8e)' 
                      : 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    borderRadius: '10px',
                    margin: '0 2px',
                    padding: '0.5rem 0.75rem',
                    transition: 'all 0.3s ease',
                    transform: currentPage === page ? 'scale(1.1)' : 'scale(1)',
                    boxShadow: currentPage === page 
                      ? '0 4px 15px rgba(255,107,107,0.3)' 
                      : '0 2px 8px rgba(102,126,234,0.2)'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== page) {
                      e.target.style.transform = 'scale(1.05)'
                      e.target.style.boxShadow = '0 4px 15px rgba(102,126,234,0.3)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== page) {
                      e.target.style.transform = 'scale(1)'
                      e.target.style.boxShadow = '0 2px 8px rgba(102,126,234,0.2)'
                    }
                  }}
                >
                  {page}
                </button>
              )}
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link border-0 fw-semibold"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                background: currentPage === totalPages ? '#f8f9fa' : 'linear-gradient(45deg, #667eea, #764ba2)',
                color: currentPage === totalPages ? '#6c757d' : 'white',
                borderRadius: '10px',
                margin: '0 2px',
                padding: '0.5rem 0.75rem',
                transition: 'all 0.3s ease'
              }}
            >
              Next
            </button>
          </li>
          
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button
              className="page-link border-0 fw-semibold"
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
              style={{
                background: currentPage === totalPages ? '#f8f9fa' : 'linear-gradient(45deg, #667eea, #764ba2)',
                color: currentPage === totalPages ? '#6c757d' : 'white',
                borderRadius: '10px',
                margin: '0 2px',
                padding: '0.5rem 0.75rem',
                transition: 'all 0.3s ease'
              }}
            >
              Last
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Pagination
