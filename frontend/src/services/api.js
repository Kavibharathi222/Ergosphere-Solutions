import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const bookService = {
  getBooks: () => api.get('/books/'),
  getBook: (id) => api.get(`/books/${id}/`),
  getRecommendations: (id) => api.get(`/recommendations/${id}/`),
  uploadBooks: (limit = 5) => api.post('/upload/', { limit }),
  askQuestion: (question) => api.post('/ask/', { question }),
};

export default api;
