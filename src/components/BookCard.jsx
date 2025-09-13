import React from 'react'
import { useNavigate } from 'react-router-dom'

function BookCard({ book, onEdit, onDelete, onBorrow, onReturn }) {
  const navigate = useNavigate()

  return (
    <div 
      className="card h-100 shadow-sm" 
      style={{ 
        border: 'none',
        borderRadius: '15px',
        transition: 'all 0.3s ease',
        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)'
      }}
    >
      <div 
        className="card-header d-flex justify-content-between align-items-center"
        style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '15px 15px 0 0',
          padding: '1.25rem'
        }}
      >
        <h5 className="card-title mb-0 fw-bold" style={{ fontSize: '1.1rem' }}>
          {book.title}
        </h5>
        <span 
          className={`badge px-3 py-2 ${book.available ? 'bg-success' : 'bg-warning'}`}
          style={{ 
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: '600'
          }}
        >
          {book.available ? 'Available' : 'Borrowed'}
        </span>
      </div>
      
      <div className="card-body" style={{ padding: '1.5rem' }}>
        <div className="mb-3">
          <div className="d-flex align-items-center mb-2">
            <strong style={{ color: '#495057' }}>Author:</strong>
          </div>
          <p className="card-text ms-4 mb-0" style={{ color: '#6c757d' }}>
            {book.author}
          </p>
        </div>

        {book.year && (
          <div className="mb-3">
          <div className="d-flex align-items-center mb-2">
            <strong style={{ color: '#495057' }}>Year:</strong>
          </div>
            <p className="card-text ms-4 mb-0" style={{ color: '#6c757d' }}>
              {book.year}
            </p>
          </div>
        )}

        {book.isbn && (
          <div className="mb-3">
          <div className="d-flex align-items-center mb-2">
            <strong style={{ color: '#495057' }}>ISBN:</strong>
          </div>
            <p className="card-text ms-4 mb-0" style={{ color: '#6c757d', fontFamily: 'monospace' }}>
              {book.isbn}
            </p>
          </div>
        )}

        {book.tags && book.tags.length > 0 && (
          <div className="mb-3">
          <div className="d-flex align-items-center mb-2">
            <strong style={{ color: '#495057' }}>Tags:</strong>
          </div>
            <div className="ms-4">
              {book.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="badge me-1 mb-1" 
                  style={{ 
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    borderRadius: '15px',
                    fontSize: '0.75rem',
                    padding: '0.4rem 0.8rem'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mb-0">
          <div className="d-flex align-items-center mb-2">
            <strong style={{ color: '#495057' }}>Borrowed:</strong>
          </div>
          <p className="card-text ms-4 mb-0" style={{ color: '#6c757d' }}>
            {book.borrowedCount || 0} times
          </p>
        </div>
      </div>
      
      <div className="card-footer" style={{ 
        background: 'transparent', 
        border: 'none', 
        padding: '0 1.5rem 1.5rem 1.5rem' 
      }}>
        <div className="d-grid gap-2" role="group">
          <button
            className="btn btn-outline-primary btn-sm fw-semibold"
            onClick={() => navigate(`/book/${book._id}`)}
            style={{ 
              borderRadius: '10px',
              padding: '0.5rem',
              transition: 'all 0.3s ease'
            }}
          >
            View Details
          </button>
          <div className="row g-2">
            <div className="col-6">
              <button
                className="btn btn-outline-secondary btn-sm fw-semibold w-100"
                onClick={onEdit}
                style={{ 
                  borderRadius: '10px',
                  padding: '0.5rem',
                  transition: 'all 0.3s ease'
                }}
              >
                Edit
              </button>
            </div>
            <div className="col-6">
              {book.available ? (
                <button
                  className="btn btn-outline-success btn-sm fw-semibold w-100"
                  onClick={onBorrow}
                  style={{ 
                    borderRadius: '10px',
                    padding: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Borrow
                </button>
              ) : (
                <button
                  className="btn btn-outline-warning btn-sm fw-semibold w-100"
                  onClick={onReturn}
                  style={{ 
                    borderRadius: '10px',
                    padding: '0.5rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Return
                </button>
              )}
            </div>
          </div>
          <button
            className="btn btn-outline-danger btn-sm fw-semibold"
            onClick={onDelete}
            style={{ 
              borderRadius: '10px',
              padding: '0.5rem',
              transition: 'all 0.3s ease'
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
