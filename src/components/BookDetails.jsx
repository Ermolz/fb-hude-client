import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import bookAPI from '../services/api.js'
import LoadingSpinner from './LoadingSpinner.jsx'
import ConfirmModal from './ConfirmModal.jsx'

function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useEffect(() => {
    loadBook()
  }, [id])

  const loadBook = async () => {
    try {
      setLoading(true)
      const data = await bookAPI.getBook(id)
      setBook(data)
    } catch (err) {
      setError('Failed to load book: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleBorrow = async () => {
    try {
      const updatedBook = await bookAPI.borrowBook(id)
      setBook(updatedBook)
    } catch (err) {
      setError('Failed to borrow book: ' + err.message)
    }
  }

  const handleReturn = async () => {
    try {
      const updatedBook = await bookAPI.returnBook(id)
      setBook(updatedBook)
    } catch (err) {
      setError('Failed to return book: ' + err.message)
    }
  }

  const handleDelete = () => {
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    try {
      await bookAPI.deleteBook(id)
      navigate('/')
    } catch (err) {
      setError('Failed to delete book: ' + err.message)
      setShowDeleteModal(false)
    }
  }

  const cancelDelete = () => {
    setShowDeleteModal(false)
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div 
        className="container-fluid" 
        style={{ 
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
          minHeight: '100vh',
          padding: '2rem 0'
        }}
      >
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div 
              className="alert alert-danger border-0 shadow-sm text-center" 
              role="alert"
              style={{ borderRadius: '20px' }}
            >
              <div className="py-4">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                <h4 className="fw-bold mb-3">{error}</h4>
                <button 
                  className="btn fw-semibold px-4 py-2"
                  onClick={() => navigate('/')}
                  style={{ 
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    border: 'none',
                    color: 'white',
                    borderRadius: '15px'
                  }}
                >
                  ← Back to Books
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div 
        className="container-fluid" 
        style={{ 
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
          minHeight: '100vh',
          padding: '2rem 0'
        }}
      >
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div 
              className="alert alert-warning border-0 shadow-sm text-center" 
              role="alert"
              style={{ borderRadius: '20px' }}
            >
              <div className="py-4">
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
                <h4 className="fw-bold mb-3">Book not found</h4>
                <p className="text-muted mb-4">The book you're looking for doesn't exist or has been removed.</p>
                <button 
                  className="btn fw-semibold px-4 py-2"
                  onClick={() => navigate('/')}
                  style={{ 
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    border: 'none',
                    color: 'white',
                    borderRadius: '15px'
                  }}
                >
                  ← Back to Books
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="container-fluid" 
      style={{ 
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
        minHeight: '100vh',
        padding: '2rem 0'
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <div 
            className="card shadow-lg border-0"
            style={{ 
              borderRadius: '20px',
              background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
            }}
          >
            <div 
              className="card-header d-flex justify-content-between align-items-center py-4"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '20px 20px 0 0'
              }}
            >
              <h2 className="mb-0 fw-bold" style={{ fontSize: '2rem' }}>
                {book.title}
              </h2>
              <span 
                className={`badge px-3 py-2 ${book.available ? 'bg-success' : 'bg-warning'}`}
                style={{ 
                  borderRadius: '20px',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}
              >
                {book.available ? 'Available' : 'Borrowed'}
              </span>
            </div>
            <div className="card-body p-5">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-2">
                      <strong style={{ color: '#495057' }}>Author:</strong>
                    </div>
                    <p className="ms-4 mb-0" style={{ color: '#6c757d', fontSize: '1.1rem' }}>
                      {book.author}
                    </p>
                  </div>

                  {book.year && (
                    <div className="mb-4">
                      <div className="d-flex align-items-center mb-2">
                        <strong style={{ color: '#495057' }}>Year:</strong>
                      </div>
                      <p className="ms-4 mb-0" style={{ color: '#6c757d', fontSize: '1.1rem' }}>
                        {book.year}
                      </p>
                    </div>
                  )}

                  {book.isbn && (
                    <div className="mb-4">
                      <div className="d-flex align-items-center mb-2">
                        <strong style={{ color: '#495057' }}>ISBN:</strong>
                      </div>
                      <p className="ms-4 mb-0" style={{ color: '#6c757d', fontSize: '1.1rem', fontFamily: 'monospace' }}>
                        {book.isbn}
                      </p>
                    </div>
                  )}

                  <div className="mb-0">
                    <div className="d-flex align-items-center mb-2">
                      <strong style={{ color: '#495057' }}>Borrowed:</strong>
                    </div>
                    <p className="ms-4 mb-0" style={{ color: '#6c757d', fontSize: '1.1rem' }}>
                      {book.borrowedCount || 0} times
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  {book.tags && book.tags.length > 0 && (
                    <div>
                      <div className="d-flex align-items-center mb-3">
                        <strong style={{ color: '#495057' }}>Tags:</strong>
                      </div>
                      <div className="ms-4">
                        {book.tags.map((tag, index) => (
                          <span 
                            key={index} 
                            className="badge me-2 mb-2" 
                            style={{ 
                              background: 'linear-gradient(45deg, #667eea, #764ba2)',
                              color: 'white',
                              borderRadius: '15px',
                              fontSize: '0.9rem',
                              padding: '0.5rem 1rem'
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="card-footer" style={{ 
              background: 'transparent', 
              border: 'none', 
              padding: '0 2rem 2rem 2rem' 
            }}>
              <div className="d-grid gap-3" role="group">
                <div className="row g-2">
                  <div className="col-md-3">
                    <button
                      className="btn btn-outline-secondary fw-semibold w-100"
                      onClick={() => navigate('/')}
                      style={{ 
                        borderRadius: '15px',
                        padding: '0.75rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      ← Back to Books
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button
                      className="btn btn-outline-primary fw-semibold w-100"
                      onClick={() => navigate(`/edit/${book._id}`)}
                      style={{ 
                        borderRadius: '15px',
                        padding: '0.75rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Edit
                    </button>
                  </div>
                  <div className="col-md-3">
                    {book.available ? (
                      <button
                        className="btn btn-success fw-semibold w-100"
                        onClick={handleBorrow}
                        style={{ 
                          borderRadius: '15px',
                          padding: '0.75rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        Borrow
                      </button>
                    ) : (
                      <button
                        className="btn btn-warning fw-semibold w-100"
                        onClick={handleReturn}
                        style={{ 
                          borderRadius: '15px',
                          padding: '0.75rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        Return
                      </button>
                    )}
                  </div>
                  <div className="col-md-3">
                    <button
                      className="btn btn-danger fw-semibold w-100"
                      onClick={handleDelete}
                      style={{ 
                        borderRadius: '15px',
                        padding: '0.75rem',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Delete Book"
        message={book ? `Are you sure you want to delete "${book.title}"? This action cannot be undone.` : ''}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  )
}

export default BookDetails
