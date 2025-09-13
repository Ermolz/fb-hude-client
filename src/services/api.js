const API_BASE_URL = 'http://localhost:3000';

class BookAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getBooks(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/api/books${queryString ? `?${queryString}` : ''}`;
    return this.request(endpoint);
  }

  async searchBooks(query, params = {}) {
    const searchParams = { q: query, ...params };
    const queryString = new URLSearchParams(searchParams).toString();
    const endpoint = `/api/books/search?${queryString}`;
    return this.request(endpoint);
  }

  async getTopAuthors(limit = 10) {
    const queryString = new URLSearchParams({ limit }).toString();
    const endpoint = `/api/books/top-authors?${queryString}`;
    return this.request(endpoint);
  }

  async getBook(id) {
    return this.request(`/api/books/${id}`);
  }

  async createBook(bookData) {
    return this.request('/api/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    });
  }

  async updateBook(id, bookData) {
    return this.request(`/api/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    });
  }

  async deleteBook(id) {
    return this.request(`/api/books/${id}`, {
      method: 'DELETE',
    });
  }

  async borrowBook(id) {
    return this.request(`/api/books/${id}/borrow`, {
      method: 'POST',
    });
  }

  async returnBook(id) {
    return this.request(`/api/books/${id}/return`, {
      method: 'POST',
    });
  }

  async healthCheck() {
    return this.request('/health');
  }
}

const bookAPI = new BookAPI();

export default bookAPI;
