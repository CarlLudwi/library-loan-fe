import { create } from 'zustand';
import { api } from '../api/client';
import type { Borrower } from '../types';

interface BorrowerState {
  borrowers: Borrower[];
  isLoading: boolean;
  error: string | null;
  fetchBorrowers: () => Promise<void>;
  addBorrower: (borrower: Omit<Borrower, 'id'>) => Promise<void>;
}

export const useBorrowerStore = create<BorrowerState>((set, get) => ({
  borrowers: [],
  isLoading: false,
  error: null,

  fetchBorrowers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get<Borrower[]>('/borrowers');
      const borrowers = Array.isArray(response.data) ? response.data : [];
      
      set({ borrowers, isLoading: false });
    } catch (error) {
      set({ error: 'Error loading borrowers', isLoading: false });
    }
  },

  addBorrower: async (borrower) => {
    set({ isLoading: true, error: null });
    try {
      await api.post<Borrower>('/borrowers', borrower);

      await get().fetchBorrowers();
    } catch (error) {
      set({ error: 'Error adding borrower', isLoading: false });
    }
  },
}));