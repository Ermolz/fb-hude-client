import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/" style={{ fontSize: '1.5rem' }}>
          Book Library
        </Link>
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          style={{ boxShadow: 'none' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link 
                className={`nav-link fw-semibold px-3 py-2 rounded ${location.pathname === '/' ? 'active' : ''}`} 
                to="/"
                style={{ 
                  transition: 'all 0.3s ease',
                  ...(location.pathname === '/' && {
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white'
                  })
                }}
              >
                Books
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link fw-semibold px-3 py-2 rounded ${location.pathname === '/authors' ? 'active' : ''}`} 
                to="/authors"
                style={{ 
                  transition: 'all 0.3s ease',
                  ...(location.pathname === '/authors' && {
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white'
                  })
                }}
              >
                Top Authors
              </Link>
            </li>
          </ul>
          <Link 
            className="btn btn-light fw-semibold px-4 py-2 rounded-pill" 
            to="/add"
            style={{ 
              background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)',
              border: 'none',
              color: 'white',
              boxShadow: '0 4px 15px rgba(255,107,107,0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 6px 20px rgba(255,107,107,0.4)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 15px rgba(255,107,107,0.3)'
            }}
          >
            Add Book
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
