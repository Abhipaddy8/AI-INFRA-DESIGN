
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MemoryTable from './components/MemoryTable';
import BrainVisualizer from './components/BrainVisualizer';
import EvalGuard from './components/EvalGuard';
import APIPlayground from './components/APIPlayground';
import { NavTab } from './types';
import { Search, Bell, HelpCircle, ChevronRight, LayoutDashboard, Database, ShieldCheck, Brain as BrainIcon, Terminal } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>(NavTab.OVERVIEW);

  const renderContent = () => {
    switch (activeTab) {
      case NavTab.MEMORY:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Live Memory Stream</h1>
                <p className="text-zinc-500 text-sm mt-1">Real-time observation of fact ingestion and vector indexing.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-[#1a1a1a] text-white text-sm font-medium border border-[#262626] rounded-md hover:bg-[#262626] transition-all">Pause Stream</button>
                <button className="px-4 py-2 bg-[#6366f1] text-white text-sm font-medium rounded-md hover:bg-[#4f46e5] transition-all">Clear Logs</button>
              </div>
            </div>
            <MemoryTable />
          </div>
        );
      case NavTab.BRAIN:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Super Memory Visualizer</h1>
                <p className="text-zinc-500 text-sm mt-1">Inspecting long-term persistence layer for individual entities.</p>
              </div>
            </div>
            <BrainVisualizer />
          </div>
        );
      case NavTab.EVALS:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Eval Guard</h1>
                <p className="text-zinc-500 text-sm mt-1">Enterprise-grade guardrails for monitoring hallucination risks.</p>
              </div>
              <button className="px-4 py-2 bg-[#6366f1] text-white text-sm font-medium rounded-md hover:bg-[#4f46e5] transition-all">Report Accuracy</button>
            </div>
            <EvalGuard />
          </div>
        );
      case NavTab.API:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">Developer API Access</h1>
                <p className="text-zinc-500 text-sm mt-1">Recall facts and manage user context with zero-latency SDKs.</p>
              </div>
            </div>
            <APIPlayground />
          </div>
        );
      default:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Facts" value="1.2M" subValue="+12k today" icon={<Database size={16}/>} />
              <StatCard title="Avg Accuracy" value="99.2%" subValue="Last 24h" icon={<ShieldCheck size={16}/>} />
              <StatCard title="Active Users" value="42,001" subValue="+4% week" icon={<BrainIcon size={16}/>} />
              <StatCard title="API Requests" value="8.4M" subValue="240 req/s" icon={<Terminal size={16}/>} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="font-bold text-white">System Ingestion Activity</h3>
                  <button className="text-xs text-[#6366f1] font-bold hover:underline" onClick={() => setActiveTab(NavTab.MEMORY)}>See all</button>
                </div>
                <MemoryTable />
              </div>
              <div className="space-y-4">
                 <div className="flex items-center justify-between px-1">
                  <h3 className="font-bold text-white">Hallucination Risk</h3>
                  <button className="text-xs text-[#6366f1] font-bold hover:underline" onClick={() => setActiveTab(NavTab.EVALS)}>View Report</button>
                </div>
                <div className="border border-[#262626] rounded-xl bg-[#0d0d0d] p-6 text-center space-y-4">
                   <div className="relative w-40 h-40 mx-auto">
                     <svg className="w-full h-full transform -rotate-90">
                       <circle cx="80" cy="80" r="70" fill="transparent" stroke="#1a1a1a" strokeWidth="12" />
                       <circle cx="80" cy="80" r="70" fill="transparent" stroke="#6366f1" strokeWidth="12" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" />
                     </svg>
                     <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold text-white">0.4%</span>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Global Risk</span>
                     </div>
                   </div>
                   <p className="text-sm text-zinc-400">Backbone's neural guardrails are currently blocking <span className="text-white font-bold">140+</span> inconsistencies/hour.</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 min-w-0">
        <header className="h-16 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 text-sm text-zinc-500">
            <LayoutDashboard size={14} />
            <ChevronRight size={14} />
            <span className="text-zinc-200 font-medium">{activeTab}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center bg-[#151515] border border-[#262626] rounded-md px-3 py-1.5 w-64 group focus-within:border-[#6366f1] transition-all">
              <Search size={14} className="text-zinc-500 mr-2 group-focus-within:text-[#6366f1]" />
              <input 
                type="text" 
                placeholder="Search memories..." 
                className="bg-transparent border-none outline-none text-xs text-white w-full placeholder:text-zinc-600"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="text-zinc-400 hover:text-white transition-colors relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full border border-[#0a0a0a]"></span>
              </button>
              <button className="text-zinc-400 hover:text-white transition-colors">
                <HelpCircle size={18} />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-[#262626]"></div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  subValue: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subValue, icon }) => (
  <div className="p-5 border border-[#262626] rounded-xl bg-[#0d0d0d] hover:bg-[#111] transition-all group">
    <div className="flex items-center justify-between mb-4">
      <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{title}</span>
      <div className="p-2 rounded-lg bg-[#1a1a1a] text-[#6366f1] group-hover:bg-[#6366f1] group-hover:text-white transition-all">
        {icon}
      </div>
    </div>
    <div className="space-y-1">
      <div className="text-2xl font-bold text-white tabular-nums">{value}</div>
      <div className="text-[10px] text-zinc-500 font-medium">{subValue}</div>
    </div>
  </div>
);

export default App;
