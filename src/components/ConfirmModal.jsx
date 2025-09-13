import React from 'react'

function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText, cancelText, type = 'danger' }) {
  if (!isOpen) return null

  const getTypeStyles = () => {
    switch (type) {
      case 'danger':
        return {
          icon: '⚠️',
          confirmBg: 'linear-gradient(45deg, #dc3545, #c82333)',
          confirmShadow: '0 4px 15px rgba(220,53,69,0.3)'
        }
      case 'warning':
        return {
          icon: '⚠️',
          confirmBg: 'linear-gradient(45deg, #ffc107, #e0a800)',
          confirmShadow: '0 4px 15px rgba(255,193,7,0.3)'
        }
      case 'info':
        return {
          icon: 'ℹ️',
          confirmBg: 'linear-gradient(45deg, #17a2b8, #138496)',
          confirmShadow: '0 4px 15px rgba(23,162,184,0.3)'
        }
      default:
        return {
          icon: '❓',
          confirmBg: 'linear-gradient(45deg, #6c757d, #5a6268)',
          confirmShadow: '0 4px 15px rgba(108,117,125,0.3)'
        }
    }
  }

  const typeStyles = getTypeStyles()

  return (
    <div 
      className="modal show d-block" 
      style={{ 
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1050
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div 
          className="modal-content border-0 shadow-lg"
          style={{ 
            borderRadius: '20px',
            background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
          }}
        >
          <div 
            className="modal-header border-0 text-center py-4"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '20px 20px 0 0'
            }}
          >
            <h4 className="modal-title fw-bold mb-0">
              {title}
            </h4>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={onClose}
              style={{ 
                position: 'absolute',
                right: '1rem',
                top: '1rem',
                fontSize: '1.5rem',
                opacity: 0.8
              }}
            >
              ×
            </button>
          </div>
          
          <div className="modal-body text-center p-5">
            <div 
              className="mb-4"
              style={{ fontSize: '4rem' }}
            >
              {typeStyles.icon}
            </div>
            <p 
              className="mb-0" 
              style={{ 
                fontSize: '1.1rem',
                color: '#495057',
                lineHeight: '1.6'
              }}
            >
              {message}
            </p>
          </div>
          
          <div 
            className="modal-footer border-0 justify-content-center gap-3 py-4"
            style={{ padding: '0 2rem 2rem 2rem' }}
          >
            <button
              type="button"
              className="btn fw-semibold px-4 py-2"
              onClick={onClose}
              style={{ 
                background: 'linear-gradient(45deg, #6c757d, #868e96)',
                border: 'none',
                color: 'white',
                borderRadius: '15px',
                fontSize: '1rem',
                boxShadow: '0 4px 15px rgba(108,117,125,0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 6px 20px rgba(108,117,125,0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 4px 15px rgba(108,117,125,0.3)'
              }}
            >
              {cancelText || 'Cancel'}
            </button>
            <button
              type="button"
              className="btn fw-semibold px-4 py-2"
              onClick={onConfirm}
              style={{ 
                background: typeStyles.confirmBg,
                border: 'none',
                color: 'white',
                borderRadius: '15px',
                fontSize: '1rem',
                boxShadow: typeStyles.confirmShadow,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 6px 20px rgba(220,53,69,0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = typeStyles.confirmShadow
              }}
            >
              {confirmText || 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
