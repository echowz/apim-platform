import { Button } from '@/components/common/Button';

interface EditorToolbarProps {
  mode: 'create' | 'edit';
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  dirty: boolean;
}

export function EditorToolbar({
  mode,
  onSave,
  onCancel,
  saving,
  dirty,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-3">
      <h1 className="text-lg font-semibold text-gray-900">
        {mode === 'create' ? 'New API' : 'Edit API'}
      </h1>
      <div className="flex items-center gap-3">
        {dirty && <span className="text-xs text-yellow-600">Unsaved changes</span>}
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave} loading={saving}>
          {mode === 'create' ? 'Create API' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
