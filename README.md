# Book Library Management System

A modern web application for managing a book library built with React and Vite.

## Features

- View, add, edit, and delete books
- Search books by title, author, ISBN, and tags
- Borrow and return books
- Filter books by availability status
- Sort books by various fields
- Pagination for large book collections
- Top authors statistics
- Responsive design with Bootstrap

## Tech Stack

- React 18.2.0
- Vite 7.1.2
- React Router DOM 6.8.0
- Bootstrap 5.3.0
- JavaScript ES6+

## Installation

1. Clone the repository
```bash
git clone <https://github.com/Ermolz/fb-hude-client.git>
cd huge-client
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open http://localhost:3001 in your browser

## Project Structure

```
src/
├── components/
│   ├── BookCard.jsx         # Book card component
│   ├── BookDetails.jsx      # Book details page
│   ├── BookForm.jsx         # Add/edit book form
│   ├── BookList.jsx         # Main book list page
│   ├── ConfirmModal.jsx     # Confirmation modal
│   ├── LoadingSpinner.jsx   # Loading indicator
│   ├── Navigation.jsx       # Navigation menu
│   ├── Pagination.jsx       # Pagination component
│   ├── SearchBar.jsx        # Search and filters
│   └── TopAuthors.jsx       # Top authors page
├── services/
│   └── api.js               # API service
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

## Routes

- `/` - Book list page
- `/add` - Add new book
- `/edit/:id` - Edit book
- `/book/:id` - Book details
- `/authors` - Top authors

## API Endpoints

The application connects to a backend API running on port 3000:

- `GET /api/books` - Get books list
- `GET /api/books/search` - Search books
- `GET /api/books/top-authors` - Get top authors
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `POST /api/books/:id/borrow` - Borrow book
- `POST /api/books/:id/return` - Return book
- `GET /api/health` - Health check

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## State Management

The application uses React hooks for state management:
- `useState` for local component state
- `useEffect` for side effects and API calls
- `useNavigate` for programmatic navigation

## Styling

The application uses Bootstrap 5 for styling with custom CSS for:
- Gradient backgrounds
- Card designs
- Button animations
- Responsive layout.
