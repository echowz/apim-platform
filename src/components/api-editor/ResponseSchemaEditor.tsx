import type { ResponseSchema } from '@/types/api';
import { Button } from '@/components/common/Button';

interface ResponseSchemaEditorProps {
  responses: ResponseSchema[];
  onChange: (responses: ResponseSchema[]) => void;
}

function createResponse(): ResponseSchema {
  return {
    statusCode: 200,
    contentType: 'application/json',
    body: {},
    description: '',
  };
}

export function ResponseSchemaEditor({ responses, onChange }: ResponseSchemaEditorProps) {
  const updateResp = (index: number, patch: Partial<ResponseSchema>) => {
    const updated = responses.map((r, i) => (i === index ? { ...r, ...patch } : r));
    onChange(updated);
  };

  const removeResp = (index: number) => {
    onChange(responses.filter((_, i) => i !== index));
  };

  const addResp = () => {
    onChange([...responses, createResponse()]);
  };

  return (
    <div className="space-y-2">
      {responses.map((resp, idx) => (
        <div key={idx} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
          <input
            type="number"
            value={resp.statusCode}
            onChange={(e) => updateResp(idx, { statusCode: parseInt(e.target.value, 10) || 200 })}
            className="w-16 border border-gray-300 rounded px-2 py-1 text-xs"
            placeholder="200"
          />
          <input
            type="text"
            value={resp.contentType}
            onChange={(e) => updateResp(idx, { contentType: e.target.value })}
            className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs"
            placeholder="application/json"
          />
          <input
            type="text"
            value={resp.description}
            onChange={(e) => updateResp(idx, { description: e.target.value })}
            className="flex-[2] border border-gray-300 rounded px-2 py-1 text-xs"
            placeholder="Description"
          />
          <Button variant="ghost" size="sm" onClick={() => removeResp(idx)}>
            &times;
          </Button>
        </div>
      ))}
      <Button variant="ghost" size="sm" onClick={addResp}>
        + Add Response
      </Button>
    </div>
  );
}
