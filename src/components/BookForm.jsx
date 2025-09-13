import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import bookAPI from '../services/api.js'
import LoadingSpinner from './LoadingSpinner.jsx'

function BookForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: '',
    isbn: '',
    tags: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (isEdit) {
      loadBook()
    }
  }, [id])

  const loadBook = async () => {
    try {
      setLoading(true)
      const book = await bookAPI.getBook(id)
      setFormData({
        title: book.title || '',
        author: book.author || '',
        year: book.year || '',
        isbn: book.isbn || '',
        tags: book.tags ? book.tags.join(', ') : ''
      })
    } catch (err) {
      setError('Failed to load book: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!formData.title.trim() || !formData.author.trim()) {
      setError('Title and author are required')
      return
    }

    try {
      setLoading(true)
      const bookData = {
        title: formData.title.trim(),
        author: formData.author.trim(),
        year: formData.year ? parseInt(formData.year) : undefined,
        isbn: formData.isbn.trim() || undefined,
        tags: formData.tags.trim() 
          ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
          : undefined
      }

      if (isEdit) {
        await bookAPI.updateBook(id, bookData)
      } else {
        await bookAPI.createBook(bookData)
      }

      navigate('/')
    } catch (err) {
      setError('Failed to save book: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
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
        <div className="col-md-8 col-lg-6">
          <div 
            className="card shadow-lg border-0"
            style={{ 
              borderRadius: '20px',
              background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
            }}
          >
            <div 
              className="card-header text-center py-4"
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '20px 20px 0 0'
              }}
            >
              <h2 className="fw-bold mb-0">
                {isEdit ? 'Edit Book' : 'Add New Book'}
              </h2>
              <p className="mb-0 opacity-75 mt-2">
                {isEdit ? 'Update book information' : 'Fill in the details below'}
              </p>
            </div>
            <div className="card-body p-5">
              {error && (
                <div 
                  className="alert alert-danger border-0 shadow-sm mb-4" 
                  role="alert" 
                  style={{ borderRadius: '15px' }}
                >
                  <div className="d-flex align-items-center">
                    <strong>{error}</strong>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="title" className="form-label fw-semibold d-flex align-items-center">
                    Title *
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 shadow-sm"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Enter book title"
                    style={{ 
                      borderRadius: '15px',
                      background: '#f8f9fa',
                      padding: '0.75rem 1rem',
                      fontSize: '1.1rem'
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="author" className="form-label fw-semibold d-flex align-items-center">
                    Author *
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 shadow-sm"
                    id="author"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    required
                    placeholder="Enter author name"
                    style={{ 
                      borderRadius: '15px',
                      background: '#f8f9fa',
                      padding: '0.75rem 1rem',
                      fontSize: '1.1rem'
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="year" className="form-label fw-semibold d-flex align-items-center">
                    Year
                  </label>
                  <input
                    type="number"
                    className="form-control border-0 shadow-sm"
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    min="0"
                    placeholder="Publication year"
                    style={{ 
                      borderRadius: '15px',
                      background: '#f8f9fa',
                      padding: '0.75rem 1rem',
                      fontSize: '1.1rem'
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="isbn" className="form-label fw-semibold d-flex align-items-center">
                    ISBN
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 shadow-sm"
                    id="isbn"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleChange}
                    minLength="3"
                    placeholder="ISBN code"
                    style={{ 
                      borderRadius: '15px',
                      background: '#f8f9fa',
                      padding: '0.75rem 1rem',
                      fontSize: '1.1rem',
                      fontFamily: 'monospace'
                    }}
                  />
                </div>

                <div className="mb-5">
                  <label htmlFor="tags" className="form-label fw-semibold d-flex align-items-center">
                    Tags
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 shadow-sm"
                    id="tags"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="Tags separated by commas (e.g., programming, javascript)"
                    style={{ 
                      borderRadius: '15px',
                      background: '#f8f9fa',
                      padding: '0.75rem 1rem',
                      fontSize: '1.1rem'
                    }}
                  />
                  <div className="form-text mt-2">
                    <span className="me-2">💡</span>
                    Separate tags with commas
                  </div>
                </div>

                <div className="d-flex gap-3 justify-content-center">
                  <button 
                    type="submit" 
                    className="btn fw-bold px-5 py-3" 
                    disabled={loading}
                    style={{ 
                      background: 'linear-gradient(45deg, #28a745, #20c997)',
                      border: 'none',
                      color: 'white',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (!e.target.disabled) {
                        e.target.style.transform = 'translateY(-2px)'
                        e.target.style.boxShadow = '0 6px 20px rgba(40, 167, 69, 0.4)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)'
                      e.target.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.3)'
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        {isEdit ? 'Updating...' : 'Adding...'}
                      </>
                    ) : (
                      <>
                        {isEdit ? 'Update Book' : 'Add Book'}
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="btn fw-bold px-5 py-3"
                    onClick={() => navigate('/')}
                    style={{ 
                      background: 'linear-gradient(45deg, #6c757d, #868e96)',
                      border: 'none',
                      color: 'white',
                      borderRadius: '15px',
                      fontSize: '1.1rem',
                      boxShadow: '0 4px 15px rgba(108, 117, 125, 0.3)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)'
                      e.target.style.boxShadow = '0 6px 20px rgba(108, 117, 125, 0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)'
                      e.target.style.boxShadow = '0 4px 15px rgba(108, 117, 125, 0.3)'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookForm
