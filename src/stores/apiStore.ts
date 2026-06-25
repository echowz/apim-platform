import { create } from 'zustand';
import type { ApiDefinition } from '@/types/api';

interface ApiStore {
  selectedApiId: string | null;
  editorDraft: Partial<ApiDefinition> | null;
  editorMode: 'create' | 'edit' | null;

  selectApi: (id: string | null) => void;
  setEditorDraft: (draft: Partial<ApiDefinition>) => void;
  updateEditorDraft: (patch: Partial<ApiDefinition>) => void;
  resetEditor: () => void;
}

export const useApiStore = create<ApiStore>((set) => ({
  selectedApiId: null,
  editorDraft: null,
  editorMode: null,

  selectApi: (id) => set({ selectedApiId: id }),
  setEditorDraft: (draft) => set({ editorDraft: draft }),
  updateEditorDraft: (patch) =>
    set((state) => ({
      editorDraft: state.editorDraft ? { ...state.editorDraft, ...patch } : patch,
    })),
  resetEditor: () => set({ editorDraft: null, editorMode: null }),
}));
