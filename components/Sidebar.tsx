
import React, { useState, useEffect } from 'react';
import { ViewType, ServerConfig } from '../types';
import { 
  LayoutGrid, 
  Server, 
  Settings, 
  PlayCircle, 
  Search,
  Monitor,
  ChevronUp,
  Tv,
  Music,
  Activity
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import QuickServerSwitcher from './QuickServerSwitcher';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  selectedServer: ServerConfig | null;
  onSwitchServer: (server: ServerConfig) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, selectedServer, onSwitchServer }) => {
  const { t } = useTranslation();
  const [showSwitcher, setShowSwitcher] = useState(false);
  const [allServers, setAllServers] = useState<ServerConfig[]>([]);

  useEffect(() => {
    const loadServers = () => {
      const all = JSON.parse(localStorage.getItem('all_servers') || '[]');
      setAllServers(all);
    };
    loadServers();
    window.addEventListener('storage', loadServers);
    return () => window.removeEventListener('storage', loadServers);
  }, []);
  
  const navItems = [
    { id: ViewType.Library, icon: LayoutGrid, label: t('library') },
    { id: ViewType.LiveTV, icon: Tv, label: t('livetv') },
    { id: ViewType.Music, icon: Music, label: t('music') },
    { id: ViewType.Dashboard, icon: Activity, label: t('dashboard') },
    { id: ViewType.Servers, icon: Server, label: t('servers') },
    { id: ViewType.Settings, icon: Settings, label: t('settings') },
  ];

  return (
    <aside className="w-64 bg-[#0e0e0e] border-r border-white/5 flex flex-col pt-12 shrink-0 relative">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <PlayCircle className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight">EMBART</span>
      </div>

      <div className="px-4 mb-8">
        <button 
          onClick={() => onViewChange(ViewType.Search)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1a1a1a] text-gray-500 hover:text-white border border-white/5 transition-all text-sm group"
        >
          <Search className="w-4 h-4 group-hover:text-blue-500 transition-colors" />
          <span>{t('search')}</span>
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
              currentView === item.id 
                ? 'bg-blue-600/10 text-blue-500' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className={`w-5 h-5 ${currentView === item.id ? 'text-blue-500' : 'text-gray-500'}`} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5 relative">
        {showSwitcher && (
          <QuickServerSwitcher 
            servers={allServers}
            activeServer={selectedServer}
            onSwitch={onSwitchServer}
            onAdd={() => onViewChange(ViewType.Servers)}
            onClose={() => setShowSwitcher(false)}
          />
        )}
        
        <button 
          onClick={() => setShowSwitcher(!showSwitcher)}
          className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#1a1a1a] hover:bg-white/5 border border-white/5 transition-all group"
        >
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
            <Monitor className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-semibold truncate">
              {selectedServer ? selectedServer.name : t('noServer')}
            </p>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="block w-1.5 h-1.5 rounded-full bg-green-500"></span>
              {t('connected')}
            </p>
          </div>
          <ChevronUp className={`w-4 h-4 text-gray-600 group-hover:text-white transition-all ${showSwitcher ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
