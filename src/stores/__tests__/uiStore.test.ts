import { useUiStore } from '@/stores/uiStore';

describe('uiStore', () => {
  beforeEach(() => {
    useUiStore.setState({
      sidebarOpen: true,
      toasts: [],
      confirmDialog: { open: false, title: '', message: '', onConfirm: null },
    });
  });

  it('initializes with default values', () => {
    const state = useUiStore.getState();
    expect(state.sidebarOpen).toBe(true);
    expect(state.toasts).toEqual([]);
    expect(state.confirmDialog.open).toBe(false);
    expect(state.confirmDialog.title).toBe('');
    expect(state.confirmDialog.message).toBe('');
    expect(state.confirmDialog.onConfirm).toBeNull();
  });

  it('toggleSidebar flips sidebar state', () => {
    useUiStore.getState().toggleSidebar();
    expect(useUiStore.getState().sidebarOpen).toBe(false);
    useUiStore.getState().toggleSidebar();
    expect(useUiStore.getState().sidebarOpen).toBe(true);
  });

  it('addToast appends toast with id', () => {
    useUiStore.getState().addToast({ type: 'success', message: 'Done' });
    const toasts = useUiStore.getState().toasts;
    expect(toasts).toHaveLength(1);
    expect(toasts[0].type).toBe('success');
    expect(toasts[0].message).toBe('Done');
    expect(toasts[0].id).toBeDefined();
  });

  it('addToast appends multiple toasts', () => {
    useUiStore.getState().addToast({ type: 'success', message: 'First' });
    useUiStore.getState().addToast({ type: 'error', message: 'Second' });
    expect(useUiStore.getState().toasts).toHaveLength(2);
  });

  it('dismissToast removes a toast by id', () => {
    useUiStore.getState().addToast({ type: 'info', message: 'Info' });
    const id = useUiStore.getState().toasts[0].id;
    useUiStore.getState().dismissToast(id);
    expect(useUiStore.getState().toasts).toHaveLength(0);
  });

  it('dismissToast does nothing for unknown id', () => {
    useUiStore.getState().addToast({ type: 'info', message: 'Info' });
    useUiStore.getState().dismissToast('nonexistent');
    expect(useUiStore.getState().toasts).toHaveLength(1);
  });

  it('showConfirm sets confirm dialog state', () => {
    const onConfirm = () => {};
    useUiStore.getState().showConfirm('Title', 'Message', onConfirm);
    const dialog = useUiStore.getState().confirmDialog;
    expect(dialog.open).toBe(true);
    expect(dialog.title).toBe('Title');
    expect(dialog.message).toBe('Message');
    expect(dialog.onConfirm).toBe(onConfirm);
  });

  it('hideConfirm resets confirm dialog', () => {
    useUiStore.getState().showConfirm('Title', 'Message', () => {});
    useUiStore.getState().hideConfirm();
    const dialog = useUiStore.getState().confirmDialog;
    expect(dialog.open).toBe(false);
    expect(dialog.title).toBe('');
    expect(dialog.message).toBe('');
    expect(dialog.onConfirm).toBeNull();
  });
});
