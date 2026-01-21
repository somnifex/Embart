
import React, { useState, useEffect, useCallback } from 'react';
import { ViewType, ServerConfig, MediaItem } from './types';
import Sidebar from './components/Sidebar';
import LibraryView from './components/LibraryView';
import DetailView from './components/DetailView';
import PlayerOverlay from './components/PlayerOverlay';
import ServerManager from './components/ServerManager';
import SettingsView from './components/SettingsView';
import PlayerContainer from './components/PlayerContainer';
import LoginView from './components/LoginView';
import GlobalSearch from './components/GlobalSearch';
import LiveTVView from './components/LiveTVView';
import MusicView from './components/MusicView';
import DashboardView from './components/DashboardView';
import { LanguageProvider } from './context/LanguageContext';
import { EmbyService } from './services/emby';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.Library);
  const [selectedServer, setSelectedServer] = useState<ServerConfig | null>(null);
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('active_server');
    if (saved) {
      const server = JSON.parse(saved);
      setSelectedServer(server);
      setIsLoggedIn(true);
    } else {
      setCurrentView(ViewType.Login);
    }
  }, []);

  const handleLogin = async (config: Partial<ServerConfig>) => {
    const baseUrl = `${config.protocol}://${config.host}${config.port ? `:${config.port}` : ''}${config.path?.startsWith('/') ? config.path : (config.path ? `/${config.path}` : '')}`;
    
    const finalConfig: ServerConfig = {
      id: 'srv-' + Date.now(),
      name: config.name || config.host || 'Emby Server',
      protocol: config.protocol as 'http' | 'https',
      host: config.host || '',
      port: config.port || '',
      path: config.path || '',
      username: config.username || '',
      password: config.password || '',
      userId: 'user-1',
      url: baseUrl,
      apiKey: '',
      deviceId: 'EMBART-' + Math.random().toString(36).substring(7).toUpperCase(),
      deviceName: 'Embart Client'
    };

    const emby = new EmbyService(finalConfig);
    const token = await emby.authenticate();
    finalConfig.apiKey = token;

    handleServerSwitch(finalConfig);
    setIsLoggedIn(true);
    setCurrentView(ViewType.Library);
  };

  const handleServerSwitch = (server: ServerConfig) => {
    setSelectedServer(server);
    localStorage.setItem('active_server', JSON.stringify(server));
    const all = JSON.parse(localStorage.getItem('all_servers') || '[]');
    if (!all.find((s: ServerConfig) => s.id === server.id)) {
      all.push(server);
      localStorage.setItem('all_servers', JSON.stringify(all));
    }
    window.dispatchEvent(new Event('storage'));
  };

  const handleSearchSelect = (item: MediaItem, server: ServerConfig) => {
    if (selectedServer?.id !== server.id) {
      handleServerSwitch(server);
    }
    setSelectedItem(item);
    setCurrentView(ViewType.Detail);
  };

  const handlePlay = useCallback((item: MediaItem) => {
    setSelectedItem(item);
    setCurrentView(ViewType.Player);
  }, []);

  const handleSelectItem = useCallback((item: MediaItem) => {
    setSelectedItem(item);
    setCurrentView(ViewType.Detail);
  }, []);

  if (!isLoggedIn && currentView === ViewType.Login) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden select-none">
      {currentView !== ViewType.Player && (
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          selectedServer={selectedServer}
          onSwitchServer={handleServerSwitch}
        />
      )}

      {currentView === ViewType.Search && (
        <GlobalSearch 
          onClose={() => setCurrentView(ViewType.Library)}
          onSelectItem={handleSearchSelect}
        />
      )}

      <main className={`flex-1 relative overflow-y-auto ${currentView === ViewType.Player ? 'h-screen' : 'mt-0'} no-scrollbar`}>
        {(() => {
          switch (currentView) {
            case ViewType.Servers:
              return <ServerManager onSelect={(s) => {
                handleServerSwitch(s);
                setCurrentView(ViewType.Library);
              }} />;
            case ViewType.Library:
              return (
                <LibraryView 
                  server={selectedServer} 
                  onSelectItem={handleSelectItem} 
                />
              );
            case ViewType.LiveTV:
              return <LiveTVView onPlay={handlePlay} />;
            case ViewType.Music:
              return <MusicView onPlay={handlePlay} />;
            case ViewType.Dashboard:
              return <DashboardView server={selectedServer} />;
            case ViewType.Detail:
              return selectedItem && (
                <DetailView 
                  item={selectedItem} 
                  onBack={() => setCurrentView(ViewType.Library)}
                  onPlay={handlePlay}
                />
              );
            case ViewType.Settings:
              return <SettingsView />;
            case ViewType.Player:
              return (
                <div className="w-full h-full relative">
                  <PlayerContainer />
                  <PlayerOverlay 
                    item={selectedItem} 
                    onClose={() => setCurrentView(ViewType.Detail)} 
                  />
                </div>
              );
            default:
              return null;
          }
        })()}
      </main>
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
