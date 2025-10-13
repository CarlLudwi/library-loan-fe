import { create } from 'zustand';
import { api } from '../api/client';
import type { Loan } from '../types';

interface LoanState {
  loans: Loan[];
  isLoading: boolean;
  error: string | null;
  fetchLoans: () => Promise<void>;
  addLoan: (loan: { borrower_id: number; book_id: number; due_at: string }) => Promise<void>;
  returnLoan: (id: number) => Promise<void>;
}

export const useLoanStore = create<LoanState>((set, get) => ({
  loans: [],
  isLoading: false,
  error: null,

  fetchLoans: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get<Loan[]>('/loans');
      const loans = Array.isArray(response.data) ? response.data : [];
      
      set({ loans, isLoading: false });
    } catch (error) {
      set({ error: 'Error loading loans', isLoading: false });
    }
  },

  addLoan: async (loan) => {
    set({ isLoading: true, error: null });
    try {
      await api.post<Loan>('/loans', loan);

      await get().fetchLoans();
    } catch (error) {
      set({ error: 'Error adding loan', isLoading: false });
    }
  },

  returnLoan: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.post<Loan>(`/loans/${id}/return`);

      await get().fetchLoans();
    } catch (error) {
      set({ error: 'Error returning loan', isLoading: false });
    }
  },
}));