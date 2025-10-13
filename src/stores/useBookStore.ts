import { create } from 'zustand';
import { api } from '../api/client';
import type { Book } from '../types';

interface BookState {
  books: Book[];
  isLoading: boolean;
  error: string | null;
  fetchBooks: () => Promise<void>;
  addBook: (book: Omit<Book, 'id'>) => Promise<void>;
}

export const useBookStore = create<BookState>((set, get) => ({
  books: [],
  isLoading: false,
  error: null,

  fetchBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get<Book[]>('/books');
      const books = Array.isArray(response.data) ? response.data : [];
      
      set({ books, isLoading: false });
    } catch (error) {
      set({ error: 'Error loading books', isLoading: false });
    }
  },

  addBook: async (book) => {
    set({ isLoading: true, error: null });
    try {
      await api.post<Book>('/books', book);

      await get().fetchBooks();
    } catch (error) {
      set({ error: 'Error adding book', isLoading: false });
    }
  },
}));