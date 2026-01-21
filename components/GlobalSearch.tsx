
import React, { useState, useEffect } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { MediaItem, ServerConfig } from '../types';
import { EmbyService } from '../services/emby';
import { Search, Loader2, Server, Film, Tv } from 'lucide-react';

interface GlobalSearchProps {
  onSelectItem: (item: MediaItem, server: ServerConfig) => void;
  onClose: () => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ onSelectItem, onClose }) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [resultsByServer, setResultsByServer] = useState<{server: ServerConfig, items: MediaItem[]}[]>([]);

  useEffect(() => {
    if (query.length < 2) {
      setResultsByServer([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      
      // Get all saved servers
      const servers: ServerConfig[] = JSON.parse(localStorage.getItem('all_servers') || '[]');
      // Also include the current active server if not in the list
      const active = JSON.parse(localStorage.getItem('active_server') || 'null');
      const allServers = [...servers];
      if (active && !allServers.find(s => s.id === active.id)) allServers.push(active);

      try {
        const searchPromises = allServers.map(async (server) => {
          const service = new EmbyService(server);
          const items = await service.search(query);
          return { server, items };
        });

        const results = await Promise.all(searchPromises);
        setResultsByServer(results.filter(r => r.items.length > 0));
      } catch (error) {
        console.error("Cross-server search failed", error);
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl animate-in fade-in duration-300 flex flex-col">
      {/* Search Header */}
      <div className="p-8 border-b border-white/5 flex items-center gap-6">
        <div className="relative flex-1">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-500" />
          <input 
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-16 pr-8 text-2xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all placeholder:text-gray-700"
          />
        </div>
        <button 
          onClick={onClose}
          className="px-8 py-6 rounded-2xl bg-white/5 hover:bg-white/10 text-xl font-bold transition-all"
        >
          {t('back')}
        </button>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
        {isSearching && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500">
            <Loader2 className="w-12 h-12 animate-spin mb-4 text-blue-600" />
            <p className="text-xl font-medium">{t('searching')}</p>
          </div>
        )}

        {!isSearching && query.length >= 2 && resultsByServer.length === 0 && (
          <div className="text-center py-20 text-gray-600">
            <p className="text-2xl font-bold">{t('noResults')}</p>
          </div>
        )}

        {!isSearching && resultsByServer.map((group) => (
          <div key={group.server.id} className="mb-16 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
              <Server className="w-6 h-6 text-blue-500" />
              <h2 className="text-2xl font-black tracking-tight uppercase italic">
                {t('resultsFrom')} <span className="text-blue-500">{group.server.name}</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
              {group.items.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onSelectItem(item, group.server)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[2/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:border-blue-500">
                    <img src={item.posterUrl} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-lg">
                      {item.type === 'Movie' ? <Film className="w-4 h-4 text-white" /> : <Tv className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-bold text-lg truncate group-hover:text-blue-500 transition-colors">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.year} • {item.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobalSearch;
