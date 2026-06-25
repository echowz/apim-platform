interface ApiBasicInfoProps {
  name: string;
  version: string;
  description: string;
  baseUrl: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export function ApiBasicInfo({
  name,
  version,
  description,
  baseUrl,
  onChange,
  errors,
}: ApiBasicInfoProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => onChange('name', e.target.value)}
          className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="My API"
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Version <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={version}
          onChange={(e) => onChange('version', e.target.value)}
          className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 ${
            errors.version ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="1.0.0"
        />
        {errors.version && <p className="mt-1 text-xs text-red-500">{errors.version}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => onChange('description', e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          rows={3}
          placeholder="Describe your API..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Base URL <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => onChange('baseUrl', e.target.value)}
          className={`w-full border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-500 ${
            errors.baseUrl ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="https://api.example.com/v1"
        />
        {errors.baseUrl && <p className="mt-1 text-xs text-red-500">{errors.baseUrl}</p>}
      </div>
    </div>
  );
}
