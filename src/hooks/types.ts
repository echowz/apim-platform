export interface FilterStore {
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive';
  sortField: 'name' | 'version' | 'createdAt';
  sortDirection: 'asc' | 'desc';
  page: number;
  pageSize: number;
}
