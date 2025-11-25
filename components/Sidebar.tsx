import React from 'react';
import { 
  LayoutDashboard, 
  Stamp, 
  ScanSearch, 
  Library, 
  FileKey, 
  Globe 
} from 'lucide-react';
import { RouteName } from '../types';

interface SidebarProps {
  currentRoute: RouteName;
  onNavigate: (route: RouteName) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentRoute, onNavigate }) => {
  const menuItems = [
    { id: RouteName.HOME, label: 'Dashboard', icon: LayoutDashboard },
    { id: RouteName.STAMP, label: 'Stamp Creation', icon: Stamp },
    { id: RouteName.DETECT, label: 'Detect Copy', icon: ScanSearch },
    { id: RouteName.ASSETS, label: 'My Assets', icon: Library },
    { id: RouteName.LICENSES, label: 'Licenses', icon: FileKey },
    { id: RouteName.REGISTRY, label: 'Public Registry', icon: Globe },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 h-screen fixed top-0 left-0 pt-20 hidden md:block">
      <div className="px-4 py-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
          Menu
        </p>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <p className="text-xs text-slate-400 mb-1">Blockchain Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-sm font-mono text-emerald-400">Mainnet (Sim)</span>
          </div>
        </div>
      </div>
    </aside>
  );
};