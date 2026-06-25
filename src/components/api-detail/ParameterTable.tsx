import type { Parameter } from '@/types/api';

interface ParameterTableProps {
  parameters: Parameter[];
}

export function ParameterTable({ parameters }: ParameterTableProps) {
  if (parameters.length === 0) {
    return <p className="text-sm text-gray-500 italic">No parameters</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            <th className="pb-2 pr-3 font-medium">Name</th>
            <th className="pb-2 pr-3 font-medium">Location</th>
            <th className="pb-2 pr-3 font-medium">Type</th>
            <th className="pb-2 pr-3 font-medium">Required</th>
            <th className="pb-2 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {parameters.map((param) => (
            <tr key={param.id} className="border-b border-gray-50">
              <td className="py-2 pr-3 font-mono text-xs font-medium text-gray-900">{param.name}</td>
              <td className="py-2 pr-3 text-gray-500">{param.location}</td>
              <td className="py-2 pr-3 text-gray-500">{param.type}</td>
              <td className="py-2 pr-3">
                {param.required ? (
                  <span className="text-red-500 text-xs">Required</span>
                ) : (
                  <span className="text-gray-400 text-xs">Optional</span>
                )}
              </td>
              <td className="py-2 text-gray-600">{param.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
