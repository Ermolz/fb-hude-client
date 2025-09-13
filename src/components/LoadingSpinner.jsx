import React from 'react'

function LoadingSpinner() {
  return (
    <div 
      className="d-flex justify-content-center align-items-center" 
      style={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}
    >
      <div 
        className="text-center p-5"
        style={{
          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
          borderRadius: '20px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}
      >
        <div 
          className="spinner-border mb-3" 
          role="status"
          style={{ 
            width: '3rem', 
            height: '3rem',
            color: '#667eea',
            borderWidth: '0.3rem'
          }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="fw-bold mb-2" style={{ color: '#495057' }}>
          Loading Books...
        </h4>
        <p className="text-muted mb-0">
          Please wait while we fetch your collection
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner
