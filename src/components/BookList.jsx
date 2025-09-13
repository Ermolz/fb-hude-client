import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import bookAPI from '../services/api.js'
import BookCard from './BookCard.jsx'
import SearchBar from './SearchBar.jsx'
import LoadingSpinner from './LoadingSpinner.jsx'
import Pagination from './Pagination.jsx'
import ConfirmModal from './ConfirmModal.jsx'

function BookList() {
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('title')
  const [sortOrder, setSortOrder] = useState('asc')
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [bookToDelete, setBookToDelete] = useState(null)
  
  const navigate = useNavigate()

  useEffect(() => {
    loadBooks()
  }, [])

  useEffect(() => {
    if (!searchQuery.trim()) {
      applyFilters()
    } else {
      setFilteredBooks(books)
    }
  }, [books, filter, sortBy, sortOrder, searchQuery])

  const loadBooks = async (page = currentPage) => {
    try {
      setLoading(true)
      setError(null)
      const data = await bookAPI.getBooks({ page, limit: itemsPerPage })
      const booksData = Array.isArray(data) ? data : (data?.items || [])
      setBooks(booksData)
      setFilteredBooks(booksData)
      if (data && !Array.isArray(data)) {
        setPagination({
          total: data.total || 0,
          page: data.page || 1,
          pages: data.pages || 1
        })
        setCurrentPage(data.page || 1)
      }
    } catch (err) {
      setError('Failed to load books: ' + err.message)
      setBooks([])
      setFilteredBooks([])
    } finally {
      setLoading(false)
    }
  }

  const searchBooks = async (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
    if (!query.trim()) {
      await loadBooks(1)
      return
    }

    try {
      setLoading(true)
      const data = await bookAPI.searchBooks(query, { page: 1, limit: itemsPerPage })
      const booksData = Array.isArray(data) ? data : (data?.items || [])
      setBooks(booksData)
      setFilteredBooks(booksData)
      if (data && !Array.isArray(data)) {
        setPagination({
          total: data.total || 0,
          page: data.page || 1,
          pages: data.pages || 1
        })
        setCurrentPage(data.page || 1)
      }
    } catch (err) {
      setError('Search failed: ' + err.message)
      setBooks([])
      setFilteredBooks([])
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...(books || [])]

    if (filter === 'available') {
      filtered = filtered.filter(book => book.available)
    } else if (filter === 'borrowed') {
      filtered = filtered.filter(book => !book.available)
    }

    filtered.sort((a, b) => {
      let aValue = a[sortBy]
      let bValue = b[sortBy]

      if (sortBy === 'borrowedCount') {
        aValue = a.borrowedCount || 0
        bValue = b.borrowedCount || 0
      }

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

    setFilteredBooks(filtered)
  }

  const handleDelete = (bookId) => {
    const book = books.find(b => b._id === bookId)
    setBookToDelete(book)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!bookToDelete) return
    
    try {
      await bookAPI.deleteBook(bookToDelete._id)
      setBooks(books.filter(book => book._id !== bookToDelete._id))
      setShowDeleteModal(false)
      setBookToDelete(null)
    } catch (err) {
      setError('Failed to delete book: ' + err.message)
      setShowDeleteModal(false)
      setBookToDelete(null)
    }
  }

  const cancelDelete = () => {
    setShowDeleteModal(false)
    setBookToDelete(null)
  }

  const handleBorrow = async (bookId) => {
    try {
      const updatedBook = await bookAPI.borrowBook(bookId)
      setBooks(books.map(book => book._id === bookId ? updatedBook : book))
    } catch (err) {
      setError('Failed to borrow book: ' + err.message)
    }
  }

  const handleReturn = async (bookId) => {
    try {
      const updatedBook = await bookAPI.returnBook(bookId)
      setBooks(books.map(book => book._id === bookId ? updatedBook : book))
    } catch (err) {
      setError('Failed to return book: ' + err.message)
    }
  }

  const handlePageChange = async (page) => {
    setCurrentPage(page)
    if (searchQuery.trim()) {
      try {
        setLoading(true)
        const data = await bookAPI.searchBooks(searchQuery, { page, limit: itemsPerPage })
        const booksData = Array.isArray(data) ? data : (data?.items || [])
        setBooks(booksData)
        setFilteredBooks(booksData)
        if (data && !Array.isArray(data)) {
          setPagination({
            total: data.total || 0,
            page: data.page || 1,
            pages: data.pages || 1
          })
        }
      } catch (err) {
        setError('Failed to load page: ' + err.message)
      } finally {
        setLoading(false)
      }
    } else {
      await loadBooks(page)
    }
  }

  const handleItemsPerPageChange = async (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1)
    if (searchQuery.trim()) {
      try {
        setLoading(true)
        const data = await bookAPI.searchBooks(searchQuery, { page: 1, limit: newItemsPerPage })
        const booksData = Array.isArray(data) ? data : (data?.items || [])
        setBooks(booksData)
        setFilteredBooks(booksData)
        if (data && !Array.isArray(data)) {
          setPagination({
            total: data.total || 0,
            page: data.page || 1,
            pages: data.pages || 1
          })
        }
      } catch (err) {
        setError('Failed to load books: ' + err.message)
      } finally {
        setLoading(false)
      }
    } else {
      await loadBooks(1)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="container-fluid" style={{ minHeight: '100vh' }}>
      <div className="row">
        <div className="col-12">
          {error && (
            <div className="alert alert-danger border-0 shadow-sm" role="alert" style={{ borderRadius: '15px' }}>
              <div className="d-flex align-items-center">
                <strong>{error}</strong>
              </div>
            </div>
          )}

          <SearchBar
            onSearch={searchBooks}
            onFilterChange={setFilter}
            onSortChange={(field, order) => {
              setSortBy(field)
              setSortOrder(order)
            }}
            onItemsPerPageChange={handleItemsPerPageChange}
            currentFilter={filter}
            currentSort={sortBy}
            currentOrder={sortOrder}
            itemsPerPage={itemsPerPage}
          />

          {pagination.total > 0 && (
            <div className="row mb-4">
              <div className="col-12">
                <div 
                  className="alert border-0 shadow-sm"
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '15px'
                  }}
                >
                  <div className="d-flex align-items-center">
                    <strong>
                      Showing {books.length} of {pagination.total} books (Page {pagination.page} of {pagination.pages})
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="row">
            {filteredBooks.length === 0 ? (
              <div className="col-12">
                <div 
                  className="text-center py-5"
                  style={{
                    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                    borderRadius: '20px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                  }}
                >
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
                  <h3 className="fw-bold mb-3" style={{ color: '#495057' }}>No books found</h3>
                  <p className="text-muted mb-4">Try adjusting your search or add a new book</p>
                  <button 
                    className="btn fw-semibold px-4 py-2"
                    onClick={() => navigate('/add')}
                    style={{ 
                      background: 'linear-gradient(45deg, #667eea, #764ba2)',
                      border: 'none',
                      color: 'white',
                      borderRadius: '15px'
                    }}
                  >
                    Add Your First Book
                  </button>
                </div>
              </div>
            ) : (
              filteredBooks.map(book => (
                <div key={book._id} className="col-md-6 col-lg-4 mb-4">
                  <BookCard
                    book={book}
                    onEdit={() => navigate(`/edit/${book._id}`)}
                    onDelete={() => handleDelete(book._id)}
                    onBorrow={() => handleBorrow(book._id)}
                    onReturn={() => handleReturn(book._id)}
                  />
                </div>
              ))
            )}
          </div>

          {pagination.total > 0 && pagination.pages > 1 && (
            <div className="row mt-5">
              <div className="col-12">
                <div 
                  className="card border-0 shadow-sm"
                  style={{ 
                    borderRadius: '20px',
                    background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
                  }}
                >
                  <div className="card-body p-4">
                    <Pagination
                      currentPage={pagination.page}
                      totalPages={pagination.pages}
                      onPageChange={handlePageChange}
                      totalItems={pagination.total}
                      itemsPerPage={itemsPerPage}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={cancelDelete}
        onConfirm={confirmDelete}
        title="Delete Book"
        message={bookToDelete ? `Are you sure you want to delete "${bookToDelete.title}"? This action cannot be undone.` : ''}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  )
}

export default BookList
