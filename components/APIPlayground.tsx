
import React, { useState } from 'react';
import { Copy, Terminal, Check } from 'lucide-react';

const APIPlayground: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const snippet = `const memory = await backbone.recall({
  userId: "user_8k92",
  query: "What is the user's technical background?",
  contextLimit: 5,
  guardrails: true
});

console.log(memory.fact); 
// Output: "Expert in Python, Rust, and distributed systems."`;

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="border border-[#262626] rounded-xl bg-[#0d0d0d] overflow-hidden">
        <div className="bg-[#111] border-b border-[#262626] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Terminal size={14} className="text-zinc-400" />
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Backbone SDK - Node.js</span>
          </div>
          <button 
            onClick={handleCopy}
            className="p-1.5 hover:bg-[#262626] rounded transition-colors"
          >
            {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} className="text-zinc-500" />}
          </button>
        </div>
        <div className="p-4">
          <pre className="text-sm font-mono text-indigo-400 bg-[#050505] p-4 rounded-lg overflow-x-auto leading-relaxed border border-[#262626]">
            <code>{snippet}</code>
          </pre>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 border border-[#262626] rounded-xl bg-[#0d0d0d] space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">REST Endpoints</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded">GET</span>
                <span className="text-xs font-mono text-zinc-300 group-hover:text-white transition-colors cursor-pointer">/v1/memories/{'{userId}'}</span>
              </div>
              <Copy size={12} className="text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
            </div>
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-500 text-[10px] font-bold rounded">POST</span>
                <span className="text-xs font-mono text-zinc-300 group-hover:text-white transition-colors cursor-pointer">/v1/ingest</span>
              </div>
              <Copy size={12} className="text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
            </div>
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <span className="px-1.5 py-0.5 bg-rose-500/10 text-rose-500 text-[10px] font-bold rounded">DELETE</span>
                <span className="text-xs font-mono text-zinc-300 group-hover:text-white transition-colors cursor-pointer">/v1/context/flush</span>
              </div>
              <Copy size={12} className="text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="p-5 border border-[#262626] rounded-xl bg-[#0d0d0d] space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Authentication</h4>
          <p className="text-xs text-zinc-500 leading-relaxed">
            All requests must include your API Key in the <code className="bg-[#1a1a1a] text-zinc-300 px-1 rounded border border-[#262626]">Authorization</code> header as a Bearer token.
          </p>
          <div className="mt-4 pt-4 border-t border-[#262626] flex items-center justify-between">
            <div>
              <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Current Key</span>
              <span className="text-xs font-mono text-white">bb_prod_••••••••9a21</span>
            </div>
            <button className="text-[10px] font-bold text-[#6366f1] uppercase border border-[#6366f1]/30 px-2 py-1 rounded hover:bg-[#6366f1]/10">Rotate Key</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIPlayground;
