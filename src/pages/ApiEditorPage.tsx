import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApiDetail } from '@/hooks/useApiDetail';
import { useCreateApi } from '@/hooks/useCreateApi';
import { useUpdateApi } from '@/hooks/useUpdateApi';
import { useUiStore } from '@/stores/uiStore';
import type { Endpoint, CreateApiPayload, UpdateApiPayload } from '@/types/api';
import { EditorToolbar } from '@/components/api-editor/EditorToolbar';
import { ApiBasicInfo } from '@/components/api-editor/ApiBasicInfo';
import { EndpointEditor } from '@/components/api-editor/EndpointEditor';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Card } from '@/components/common/Card';

interface FormState {
  name: string;
  version: string;
  description: string;
  baseUrl: string;
  endpoints: Endpoint[];
}

const initialFormState: FormState = {
  name: '',
  version: '1.0.0',
  description: '',
  baseUrl: '',
  endpoints: [],
};

const VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z0-9\s\-_]+$/,
  },
  version: {
    required: true,
    pattern: /^\d+\.\d+\.\d+$/,
  },
  baseUrl: {
    required: true,
    pattern: /^https?:\/\/.+/,
  },
  endpoint: {
    path: {
      required: true,
      pattern: /^\/[a-zA-Z0-9\/\-_:{}]+$/,
    },
  },
};

function validate(form: FormState): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.name || form.name.length < VALIDATION_RULES.name.minLength) {
    errors.name = `Name must be at least ${VALIDATION_RULES.name.minLength} characters`;
  } else if (form.name.length > VALIDATION_RULES.name.maxLength) {
    errors.name = `Name must be at most ${VALIDATION_RULES.name.maxLength} characters`;
  } else if (!VALIDATION_RULES.name.pattern.test(form.name)) {
    errors.name = 'Name can only contain letters, numbers, spaces, hyphens, and underscores';
  }
  if (!form.version) {
    errors.version = 'Version is required';
  } else if (!VALIDATION_RULES.version.pattern.test(form.version)) {
    errors.version = 'Version must be semver format (e.g. 1.0.0)';
  }
  if (!form.baseUrl) {
    errors.baseUrl = 'Base URL is required';
  } else if (!VALIDATION_RULES.baseUrl.pattern.test(form.baseUrl)) {
    errors.baseUrl = 'Base URL must start with http:// or https://';
  }
  return errors;
}

export function ApiEditorPage() {
  const { apiId } = useParams<{ apiId: string }>();
  const navigate = useNavigate();
  const { addToast, showConfirm } = useUiStore();

  const createMutation = useCreateApi();
  const updateMutation = useUpdateApi(apiId ?? '');
  const { data, isLoading: loadingDetail } = useApiDetail(apiId ?? null);

  const isEdit = !!apiId;

  const [form, setForm] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (isEdit && data?.data) {
      const api = data.data;
      setForm({
        name: api.name,
        version: api.version,
        description: api.description,
        baseUrl: api.baseUrl,
        endpoints: api.endpoints,
      });
    }
  }, [isEdit, data]);

  useEffect(() => {
    if (!isEdit) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isEdit, dirty]);

  const handleFieldChange = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setDirty(true);
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleEndpointsChange = useCallback((endpoints: Endpoint[]) => {
    setForm((prev) => ({ ...prev, endpoints }));
    setDirty(true);
  }, []);

  const handleSave = useCallback(() => {
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      addToast({ type: 'error', message: 'Please fix the form errors before saving' });
      return;
    }

    if (isEdit && apiId) {
      const payload: UpdateApiPayload = {
        name: form.name,
        version: form.version,
        description: form.description,
        baseUrl: form.baseUrl,
        endpoints: form.endpoints.map(({ id, ...rest }) => rest),
      };
      updateMutation.mutate(payload, {
        onSuccess: () => {
          addToast({ type: 'success', message: 'API updated successfully' });
          navigate(`/apis/${apiId}`);
        },
        onError: () => {
          addToast({ type: 'error', message: 'Failed to update API' });
        },
      });
    } else {
      const payload: CreateApiPayload = {
        name: form.name,
        version: form.version,
        description: form.description,
        baseUrl: form.baseUrl,
        endpoints: form.endpoints.map(({ id, ...rest }) => rest),
      };
      createMutation.mutate(payload, {
        onSuccess: (result) => {
          addToast({ type: 'success', message: 'API created successfully' });
          navigate(`/apis/${result.data.id}`);
        },
        onError: () => {
          addToast({ type: 'error', message: 'Failed to create API' });
        },
      });
    }
  }, [form, isEdit, apiId, addToast, createMutation, updateMutation, navigate]);

  const handleCancel = useCallback(() => {
    if (dirty) {
      showConfirm(
        'Unsaved Changes',
        'You have unsaved changes. Are you sure you want to leave?',
        () => navigate(isEdit ? `/apis/${apiId}` : '/apis')
      );
    } else {
      navigate(isEdit ? `/apis/${apiId}` : '/apis');
    }
  }, [dirty, isEdit, apiId, navigate, showConfirm]);

  if (isEdit && loadingDetail) return <LoadingSpinner size="lg" label="Loading API..." />;

  return (
    <div className="space-y-6">
      <EditorToolbar
        mode={isEdit ? 'edit' : 'create'}
        onSave={handleSave}
        onCancel={handleCancel}
        saving={createMutation.isPending || updateMutation.isPending}
        dirty={dirty}
      />
      <Card title="Basic Information">
        <ApiBasicInfo
          name={form.name}
          version={form.version}
          description={form.description}
          baseUrl={form.baseUrl}
          onChange={handleFieldChange}
          errors={errors}
        />
      </Card>
      <Card title="Endpoints">
        <EndpointEditor
          endpoints={form.endpoints}
          onChange={handleEndpointsChange}
        />
      </Card>
    </div>
  );
}
