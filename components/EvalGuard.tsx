
import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { MOCK_EVALS } from '../constants';

const EvalGuard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-[#262626] rounded-lg bg-[#0d0d0d]">
          <span className="text-xs text-zinc-500 font-medium">Model Trust Score</span>
          <div className="mt-2 text-3xl font-bold text-white">98.4%</div>
          <div className="mt-1 flex items-center gap-2 text-emerald-500 text-xs">
            <CheckCircle2 size={12} />
            <span>Above threshold</span>
          </div>
        </div>
        <div className="p-4 border border-[#262626] rounded-lg bg-[#0d0d0d]">
          <span className="text-xs text-zinc-500 font-medium">Hallucinations Today</span>
          <div className="mt-2 text-3xl font-bold text-white">0.2%</div>
          <div className="mt-1 flex items-center gap-2 text-zinc-500 text-xs">
            <ShieldCheck size={12} />
            <span>Down 12% from yesterday</span>
          </div>
        </div>
        <div className="p-4 border border-[#262626] rounded-lg bg-[#0d0d0d]">
          <span className="text-xs text-zinc-500 font-medium">Latency (Eval)</span>
          <div className="mt-2 text-3xl font-bold text-white">142ms</div>
          <div className="mt-1 flex items-center gap-2 text-amber-500 text-xs">
            <AlertTriangle size={12} />
            <span>Slightly high workload</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-white px-1">Latest Guardrail Events</h3>
        {MOCK_EVALS.map((ev) => (
          <div key={ev.id} className="border border-[#262626] rounded-lg bg-[#0d0d0d] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#262626] flex items-center justify-between bg-[#111]">
              <div className="flex items-center gap-3">
                {ev.passed ? (
                  <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-tighter">Pass</div>
                ) : (
                  <div className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[10px] font-bold uppercase tracking-tighter">Fail</div>
                )}
                <span className="text-xs font-mono text-zinc-500">{ev.timestamp}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Hallucination Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${ev.riskScore > 50 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${ev.riskScore}%` }}
                      />
                    </div>
                    <span className={`text-xs font-bold ${ev.riskScore > 50 ? 'text-rose-500' : 'text-emerald-500'}`}>
                      {ev.riskScore}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-4 border-r border-[#262626] space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Retrieved Context</span>
                  <p className="mt-1 text-sm text-zinc-300 leading-relaxed italic bg-[#151515] p-2 rounded border border-[#262626]">{ev.retrievedContext}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Query</span>
                  <p className="mt-1 text-sm text-white font-medium">{ev.prompt}</p>
                </div>
              </div>
              <div className="p-4 bg-[#0a0a0a] space-y-3">
                <span className="text-[10px] font-bold text-[#6366f1] uppercase tracking-widest">LLM Output</span>
                <p className={`text-sm leading-relaxed p-2 rounded border ${
                  ev.passed ? 'text-zinc-300 border-[#262626]' : 'text-rose-300 border-rose-500/30 bg-rose-500/5'
                }`}>
                  {ev.llmOutput}
                </p>
                {!ev.passed && (
                  <div className="flex items-center gap-2 text-rose-500 text-xs font-medium">
                    <XCircle size={14} />
                    <span>Fact inconsistency detected: LLM claims budget is "unlimited".</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvalGuard;
