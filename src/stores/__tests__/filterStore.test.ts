import { useFilterStore } from '@/stores/filterStore';

describe('filterStore', () => {
  beforeEach(() => {
    useFilterStore.setState({
      searchQuery: '',
      statusFilter: 'all',
      sortField: 'createdAt',
      sortDirection: 'desc',
      page: 1,
      pageSize: 10,
    });
  });

  it('initializes with default values', () => {
    const state = useFilterStore.getState();
    expect(state.searchQuery).toBe('');
    expect(state.statusFilter).toBe('all');
    expect(state.sortField).toBe('createdAt');
    expect(state.sortDirection).toBe('desc');
    expect(state.page).toBe(1);
    expect(state.pageSize).toBe(10);
  });

  it('setSearch updates query and resets page to 1', () => {
    useFilterStore.setState({ page: 3 });
    useFilterStore.getState().setSearch('test');
    const state = useFilterStore.getState();
    expect(state.searchQuery).toBe('test');
    expect(state.page).toBe(1);
  });

  it('setStatusFilter updates filter and resets page to 1', () => {
    useFilterStore.setState({ page: 2 });
    useFilterStore.getState().setStatusFilter('active');
    const state = useFilterStore.getState();
    expect(state.statusFilter).toBe('active');
    expect(state.page).toBe(1);
  });

  it('setSort changes sort field and direction', () => {
    useFilterStore.getState().setSort('name', 'asc');
    const state = useFilterStore.getState();
    expect(state.sortField).toBe('name');
    expect(state.sortDirection).toBe('asc');
  });

  it('setSort accepts string field name', () => {
    useFilterStore.getState().setSort('version', 'desc');
    const state = useFilterStore.getState();
    expect(state.sortField).toBe('version');
    expect(state.sortDirection).toBe('desc');
  });

  it('setPage updates page number', () => {
    useFilterStore.getState().setPage(5);
    expect(useFilterStore.getState().page).toBe(5);
  });

  it('resetFilters restores initial state', () => {
    useFilterStore.setState({
      searchQuery: 'test',
      statusFilter: 'active',
      sortField: 'name',
      sortDirection: 'asc',
      page: 3,
    });
    useFilterStore.getState().resetFilters();
    const state = useFilterStore.getState();
    expect(state.searchQuery).toBe('');
    expect(state.statusFilter).toBe('all');
    expect(state.sortField).toBe('createdAt');
    expect(state.sortDirection).toBe('desc');
    expect(state.page).toBe(1);
  });
});
