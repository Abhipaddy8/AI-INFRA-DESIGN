
import React from 'react';
import { MOCK_MEMORIES } from '../constants';

const MemoryTable: React.FC = () => {
  return (
    <div className="border border-[#262626] rounded-lg bg-[#0d0d0d] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#262626] bg-[#0a0a0a]">
              <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider w-8"></th>
              <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Timestamp</th>
              <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">User ID</th>
              <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider">Fact Extracted</th>
              <th className="px-4 py-3 text-xs font-semibold text-zinc-400 uppercase tracking-wider text-right">Confidence</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            {MOCK_MEMORIES.map((log) => (
              <tr key={log.id} className="hover:bg-[#151515] transition-colors group">
                <td className="px-4 py-4">
                  <div className={`w-2 h-2 rounded-full ${
                    log.status === 'healthy' ? 'bg-emerald-500 animate-pulse' : 
                    log.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                  }`} />
                </td>
                <td className="px-4 py-4 text-xs font-mono text-zinc-500 tabular-nums">
                  {log.timestamp}
                </td>
                <td className="px-4 py-4 text-sm font-medium text-white">
                  {log.userId}
                </td>
                <td className="px-4 py-4 text-sm text-zinc-300">
                  {log.fact}
                </td>
                <td className="px-4 py-4 text-right">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    log.confidence > 0.9 ? 'text-emerald-400 bg-emerald-400/10' :
                    log.confidence > 0.8 ? 'text-amber-400 bg-amber-400/10' :
                    'text-rose-400 bg-rose-400/10'
                  }`}>
                    {(log.confidence * 100).toFixed(0)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-[#262626] bg-[#0a0a0a] flex items-center justify-between text-xs text-zinc-500">
        <span>Showing last 5 ingestion events</span>
        <button className="text-[#6366f1] hover:underline font-medium">View detailed logs</button>
      </div>
    </div>
  );
};

export default MemoryTable;
