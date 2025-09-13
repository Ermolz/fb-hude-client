import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import BookList from './components/BookList.jsx'
import BookForm from './components/BookForm.jsx'
import BookDetails from './components/BookDetails.jsx'
import TopAuthors from './components/TopAuthors.jsx'
import Navigation from './components/Navigation.jsx'
import bookAPI from './services/api.js'

function App() {
  const [serverStatus, setServerStatus] = useState('checking')

  useEffect(() => {
    checkServerStatus()
  }, [])

  const checkServerStatus = async () => {
    try {
      await bookAPI.healthCheck()
      setServerStatus('online')
    } catch (error) {
      setServerStatus('offline')
      console.error('Server is not available:', error)
    }
  }

  if (serverStatus === 'checking') {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Checking server connection...</p>
        </div>
      </div>
    )
  }

  if (serverStatus === 'offline') {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Server Unavailable</h4>
          <p>Cannot connect to the backend server. Please make sure the server is running on port 3000.</p>
          <hr />
          <button className="btn btn-outline-danger" onClick={checkServerStatus}>
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <Navigation />
        <main className="container-fluid py-4" style={{background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'}}>
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/add" element={<BookForm />} />
            <Route path="/edit/:id" element={<BookForm />} />
            <Route path="/book/:id" element={<BookDetails />} />
            <Route path="/authors" element={<TopAuthors />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
