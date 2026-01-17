
import React from 'react';
import { User, Calendar, Database, Sparkles, MoreHorizontal } from 'lucide-react';
import { MOCK_BRAIN } from '../constants';

const BrainVisualizer: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <div className="border border-[#262626] rounded-xl bg-[#0d0d0d] p-6 text-center">
          <img 
            src={MOCK_BRAIN.avatar} 
            alt={MOCK_BRAIN.name} 
            className="w-20 h-20 rounded-full mx-auto border-2 border-[#6366f1] mb-4"
          />
          <h2 className="text-lg font-bold text-white">{MOCK_BRAIN.name}</h2>
          <p className="text-xs text-zinc-500 font-mono mb-6">{MOCK_BRAIN.id}</p>
          
          <div className="grid grid-cols-2 gap-2 text-left">
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Memories</span>
              <span className="text-lg font-bold text-white tabular-nums">{MOCK_BRAIN.metrics.memoryCount}</span>
            </div>
            <div className="bg-[#1a1a1a] p-3 rounded-lg">
              <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Volume</span>
              <span className="text-lg font-bold text-white">{MOCK_BRAIN.metrics.interactionVol}</span>
            </div>
          </div>

          <button className="w-full mt-6 py-2 bg-[#262626] hover:bg-[#333] text-white text-sm font-medium rounded-lg transition-all">
            Edit Profile
          </button>
        </div>

        <div className="border border-[#262626] rounded-xl bg-[#0d0d0d] p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white">System Flags</span>
            <MoreHorizontal size={14} className="text-zinc-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Auto-Recall</span>
              <span className="text-emerald-500 font-bold">ON</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Eval Guard</span>
              <span className="text-emerald-500 font-bold">ON</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500">Persistence</span>
              <span className="text-white">High</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-[#6366f1]" size={20} />
            Extracted Knowledge
          </h3>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-xs font-medium bg-[#1a1a1a] text-zinc-300 rounded border border-[#262626] hover:bg-[#262626]">
              Timeline View
            </button>
            <button className="px-3 py-1.5 text-xs font-medium bg-[#6366f1] text-white rounded hover:bg-[#4f46e5]">
              Flush Context
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_BRAIN.facts.map((fact, i) => (
            <div key={i} className="p-4 border border-[#262626] rounded-xl bg-[#0d0d0d] hover:border-[#6366f1]/30 transition-all group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-16 h-16 bg-[#6366f1]/5 rounded-bl-full translate-x-4 -translate-y-4 group-hover:bg-[#6366f1]/10 transition-all" />
               <div className="flex items-center justify-between mb-3">
                 <span className="px-2 py-0.5 bg-[#1a1a1a] border border-[#262626] rounded text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{fact.category}</span>
                 <span className="text-[10px] text-zinc-600 font-mono italic">{fact.updatedAt}</span>
               </div>
               <p className="text-sm text-zinc-200 leading-relaxed font-medium">{fact.content}</p>
            </div>
          ))}
          <button className="border-2 border-dashed border-[#262626] rounded-xl flex flex-col items-center justify-center p-8 hover:bg-[#0d0d0d] hover:border-zinc-700 transition-all group">
            <div className="p-2 rounded-full bg-[#1a1a1a] mb-2 group-hover:scale-110 transition-transform">
              <Database size={20} className="text-zinc-500" />
            </div>
            <span className="text-sm font-medium text-zinc-500">Inject Manual Fact</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrainVisualizer;
