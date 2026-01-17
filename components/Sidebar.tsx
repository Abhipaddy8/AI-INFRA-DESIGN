
import React from 'react';
import { 
  Database, 
  Brain, 
  ShieldCheck, 
  Terminal, 
  Settings, 
  Activity, 
  ChevronRight,
  DatabaseZap
} from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { name: NavTab.OVERVIEW, icon: Activity },
    { name: NavTab.MEMORY, icon: Database },
    { name: NavTab.BRAIN, icon: Brain },
    { name: NavTab.EVALS, icon: ShieldCheck },
    { name: NavTab.API, icon: Terminal },
    { name: NavTab.SETTINGS, icon: Settings },
  ];

  return (
    <div className="w-64 border-r border-[#262626] bg-[#0a0a0a] flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-[#6366f1] rounded flex items-center justify-center">
          <DatabaseZap size={18} className="text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Backbone</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => onTabChange(item.name)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-all group ${
                isActive 
                  ? 'bg-[#262626] text-white' 
                  : 'text-zinc-400 hover:text-white hover:bg-[#1a1a1a]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              {isActive && <ChevronRight size={14} className="text-[#6366f1]" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#262626]">
        <div className="bg-[#1a1a1a] rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Node Cluster</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>
          <p className="text-xs text-white font-medium">us-east-production-01</p>
          <div className="mt-3 w-full bg-[#262626] h-1 rounded-full overflow-hidden">
            <div className="bg-[#6366f1] h-full w-[64%]"></div>
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
            <span>RAM Usage</span>
            <span>64.2%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
