import React, { useState, useEffect } from 'react'
import bookAPI from '../services/api.js'
import LoadingSpinner from './LoadingSpinner.jsx'

function TopAuthors() {
  const [authors, setAuthors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadTopAuthors()
  }, [])

  const loadTopAuthors = async () => {
    try {
      setLoading(true)
      const data = await bookAPI.getTopAuthors(20)
      const authorsData = Array.isArray(data) ? data : []
      // Sort by number of books (descending), then by total borrowed (descending)
      const sortedAuthors = authorsData.sort((a, b) => {
        if (b.books !== a.books) {
          return b.books - a.books
        }
        return b.totalBorrowed - a.totalBorrowed
      })
      setAuthors(sortedAuthors)
    } catch (err) {
      setError('Failed to load authors: ' + err.message)
      setAuthors([])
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
      <div className="row">
        <div className="col-12">
          <div 
            className="d-flex justify-content-center align-items-center mb-5 p-4"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '20px',
              color: 'white',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
            }}
          >
            <div className="text-center">
              <h1 className="fw-bold mb-2" style={{ fontSize: '2.5rem' }}>
                Top Authors
              </h1>
              <p className="mb-0 opacity-75">
                Most popular authors in your library
              </p>
            </div>
          </div>
          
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

          {authors.length === 0 ? (
            <div 
              className="text-center py-5"
              style={{
                background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                borderRadius: '20px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👥</div>
              <h3 className="fw-bold mb-3" style={{ color: '#495057' }}>No authors found</h3>
              <p className="text-muted mb-0">No author data available at the moment</p>
            </div>
          ) : (
            <div className="row">
              {authors.map((author, index) => (
                <div key={`author-${author.author}-${index}`} className="col-md-6 col-lg-4 mb-4">
                  <div 
                    className="card h-100 shadow-sm border-0"
                    style={{ 
                      borderRadius: '15px',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)'
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)'
                    }}
                  >
                    <div 
                      className="card-header text-center py-3"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '15px 15px 0 0'
                      }}
                    >
                      <div 
                        className="badge mb-2"
                        style={{
                          background: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          fontSize: '1.2rem',
                          padding: '0.5rem 1rem',
                          borderRadius: '20px'
                        }}
                      >
                        #{index + 1}
                      </div>
                    </div>
                    <div className="card-body text-center p-4">
                      <h5 
                        className="card-title fw-bold mb-3" 
                        style={{ 
                          color: '#495057',
                          fontSize: '1.3rem',
                          lineHeight: '1.4'
                        }}
                      >
                        {author.author}
                      </h5>
                      <div className="d-flex justify-content-center align-items-center flex-wrap gap-2">
                        <span 
                          className="badge px-3 py-2"
                          style={{
                            background: 'linear-gradient(45deg, #28a745, #20c997)',
                            color: 'white',
                            fontSize: '1rem',
                            borderRadius: '20px',
                            fontWeight: '600'
                          }}
                        >
                          {author.books} {author.books === 1 ? 'book' : 'books'}
                        </span>
                        <span 
                          className="badge px-3 py-2"
                          style={{
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            color: 'white',
                            fontSize: '1rem',
                            borderRadius: '20px',
                            fontWeight: '600'
                          }}
                        >
                          {author.totalBorrowed} borrowed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TopAuthors
