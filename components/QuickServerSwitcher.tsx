
import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { ServerConfig } from '../types';
import { Monitor, Check, Plus, Server } from 'lucide-react';

interface QuickServerSwitcherProps {
  servers: ServerConfig[];
  activeServer: ServerConfig | null;
  onSwitch: (server: ServerConfig) => void;
  onAdd: () => void;
  onClose: () => void;
}

const QuickServerSwitcher: React.FC<QuickServerSwitcherProps> = ({ 
  servers, 
  activeServer, 
  onSwitch, 
  onAdd,
  onClose 
}) => {
  const { t } = useTranslation();

  return (
    <div className="absolute bottom-20 left-4 w-72 glass rounded-2xl p-2 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200 z-[60] border border-white/10">
      <div className="p-3 border-b border-white/5 mb-2">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">{t('switchServer')}</h3>
      </div>
      
      <div className="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
        {servers.map((server) => {
          const isActive = activeServer?.id === server.id;
          return (
            <button
              key={server.id}
              onClick={() => {
                onSwitch(server);
                onClose();
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/20' : 'bg-[#2a2a2a]'}`}>
                <Server className="w-4 h-4" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-bold truncate">{server.name}</p>
                <p className={`text-[10px] truncate ${isActive ? 'text-blue-100' : 'text-gray-600'}`}>{server.url}</p>
              </div>
              {isActive && <Check className="w-4 h-4" />}
            </button>
          );
        })}
      </div>

      <div className="mt-2 pt-2 border-t border-white/5">
        <button
          onClick={() => {
            onAdd();
            onClose();
          }}
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-blue-500 transition-all text-sm font-bold"
        >
          <Plus className="w-4 h-4" />
          {t('addServer')}
        </button>
      </div>
    </div>
  );
};

export default QuickServerSwitcher;
