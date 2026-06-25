import type { Parameter } from '@/types/api';
import { Button } from '@/components/common/Button';

interface ParameterEditorProps {
  parameters: Parameter[];
  onChange: (parameters: Parameter[]) => void;
}

let paramIdCounter = 0;

function createParam(): Parameter {
  return {
    id: `param-new-${++paramIdCounter}`,
    name: '',
    location: 'query',
    type: 'string',
    required: false,
    description: '',
  };
}

export function ParameterEditor({ parameters, onChange }: ParameterEditorProps) {
  const updateParam = (index: number, patch: Partial<Parameter>) => {
    const updated = parameters.map((p, i) => (i === index ? { ...p, ...patch } : p));
    onChange(updated);
  };

  const removeParam = (index: number) => {
    onChange(parameters.filter((_, i) => i !== index));
  };

  const addParam = () => {
    onChange([...parameters, createParam()]);
  };

  return (
    <div className="space-y-2">
      {parameters.map((param, idx) => (
        <div key={param.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <input
            type="text"
            value={param.name}
            onChange={(e) => updateParam(idx, { name: e.target.value })}
            placeholder="name"
            className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs font-mono"
          />
          <select
            value={param.location}
            onChange={(e) => updateParam(idx, { location: e.target.value as Parameter['location'] })}
            className="border border-gray-300 rounded px-2 py-1 text-xs"
          >
            <option value="query">query</option>
            <option value="path">path</option>
            <option value="header">header</option>
            <option value="cookie">cookie</option>
          </select>
          <select
            value={param.type}
            onChange={(e) => updateParam(idx, { type: e.target.value as Parameter['type'] })}
            className="border border-gray-300 rounded px-2 py-1 text-xs"
          >
            <option value="string">string</option>
            <option value="integer">integer</option>
            <option value="boolean">boolean</option>
            <option value="number">number</option>
            <option value="array">array</option>
            <option value="object">object</option>
          </select>
          <label className="flex items-center gap-1 text-xs">
            <input
              type="checkbox"
              checked={param.required}
              onChange={(e) => updateParam(idx, { required: e.target.checked })}
            />
            Req
          </label>
          <Button variant="ghost" size="sm" onClick={() => removeParam(idx)}>
            &times;
          </Button>
        </div>
      ))}
      <Button variant="ghost" size="sm" onClick={addParam}>
        + Add Parameter
      </Button>
    </div>
  );
}
