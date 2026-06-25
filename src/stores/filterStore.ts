import { create } from 'zustand';

interface FilterStore {
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive';
  sortField: 'name' | 'version' | 'createdAt';
  sortDirection: 'asc' | 'desc';
  page: number;
  pageSize: number;

  setSearch: (q: string) => void;
  setStatusFilter: (f: 'all' | 'active' | 'inactive') => void;
  setSort: (field: string, dir: 'asc' | 'desc') => void;
  setPage: (p: number) => void;
  resetFilters: () => void;
}

const initialState = {
  searchQuery: '',
  statusFilter: 'all' as const,
  sortField: 'createdAt' as const,
  sortDirection: 'desc' as const,
  page: 1,
  pageSize: 10,
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialState,

  setSearch: (q) => set({ searchQuery: q, page: 1 }),
  setStatusFilter: (f) => set({ statusFilter: f, page: 1 }),
  setSort: (field, dir) =>
    set({ sortField: field as 'name' | 'version' | 'createdAt', sortDirection: dir }),
  setPage: (p) => set({ page: p }),
  resetFilters: () => set(initialState),
}));
