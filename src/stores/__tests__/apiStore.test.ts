import { useApiStore } from '@/stores/apiStore';

describe('apiStore', () => {
  beforeEach(() => {
    useApiStore.setState({ selectedApiId: null, editorDraft: null, editorMode: null });
  });

  it('initializes with default values', () => {
    const state = useApiStore.getState();
    expect(state.selectedApiId).toBeNull();
    expect(state.editorDraft).toBeNull();
    expect(state.editorMode).toBeNull();
  });

  it('selectApi sets selectedApiId', () => {
    useApiStore.getState().selectApi('api-001');
    expect(useApiStore.getState().selectedApiId).toBe('api-001');
  });

  it('selectApi clears selection with null', () => {
    useApiStore.getState().selectApi('api-001');
    useApiStore.getState().selectApi(null);
    expect(useApiStore.getState().selectedApiId).toBeNull();
  });

  it('setEditorDraft stores draft', () => {
    const draft = { name: 'Test API', version: '1.0.0' };
    useApiStore.getState().setEditorDraft(draft);
    expect(useApiStore.getState().editorDraft).toEqual(draft);
  });

  it('updateEditorDraft merges with existing draft', () => {
    useApiStore.getState().setEditorDraft({ name: 'Test', version: '1.0.0' });
    useApiStore.getState().updateEditorDraft({ description: 'A test API' });
    expect(useApiStore.getState().editorDraft).toEqual({
      name: 'Test',
      version: '1.0.0',
      description: 'A test API',
    });
  });

  it('updateEditorDraft creates draft when null', () => {
    useApiStore.getState().updateEditorDraft({ name: 'New API' });
    expect(useApiStore.getState().editorDraft).toEqual({ name: 'New API' });
  });

  it('resetEditor clears draft and mode', () => {
    useApiStore.setState({ editorDraft: { name: 'Test' }, editorMode: 'create' });
    useApiStore.getState().resetEditor();
    expect(useApiStore.getState().editorDraft).toBeNull();
    expect(useApiStore.getState().editorMode).toBeNull();
  });
});
