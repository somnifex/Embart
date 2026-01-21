
import React, { useState, useEffect } from 'react';
import { ServerConfig } from '../types';
import { Plus, Server, MoreVertical, Trash2, Edit2, ShieldCheck, Globe, X, Save, User, Lock, Hash, Link as LinkIcon } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

interface ServerManagerProps {
  onSelect: (server: ServerConfig) => void;
}

const ServerManager: React.FC<ServerManagerProps> = ({ onSelect }) => {
  const { t } = useTranslation();
  const [servers, setServers] = useState<ServerConfig[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingServer, setEditingServer] = useState<ServerConfig | null>(null);
  
  // Form State
  const [formName, setFormName] = useState('');
  const [formProtocol, setFormProtocol] = useState<'http' | 'https'>('https');
  const [formHost, setFormHost] = useState('');
  const [formPort, setFormPort] = useState('443');
  const [formPath, setFormPath] = useState('');
  const [formUsername, setFormUsername] = useState('');
  const [formPassword, setFormPassword] = useState('');

  const loadServers = () => {
    const all = JSON.parse(localStorage.getItem('all_servers') || '[]');
    setServers(all);
  };

  useEffect(() => {
    loadServers();
  }, []);

  const openAddModal = () => {
    setEditingServer(null);
    setFormName('');
    setFormProtocol('https');
    setFormHost('');
    setFormPort('443');
    setFormPath('');
    setFormUsername('');
    setFormPassword('');
    setIsModalOpen(true);
  };

  const openEditModal = (server: ServerConfig, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingServer(server);
    setFormName(server.name);
    setFormProtocol(server.protocol || 'https');
    setFormHost(server.host || '');
    setFormPort(server.port || '443');
    setFormPath(server.path || '');
    setFormUsername(server.username || '');
    setFormPassword(server.password || '');
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formHost || !formUsername) return;

    // Compute final URL
    const baseUrl = `${formProtocol}://${formHost}${formPort ? `:${formPort}` : ''}${formPath.startsWith('/') ? formPath : (formPath ? `/${formPath}` : '')}`;

    let updatedServers: ServerConfig[];
    const newConfig: Partial<ServerConfig> = {
      name: formName || formHost,
      protocol: formProtocol,
      host: formHost,
      port: formPort,
      path: formPath,
      username: formUsername,
      password: formPassword,
      url: baseUrl,
      userId: 'user-1'
    };

    if (editingServer) {
      updatedServers = servers.map(s => s.id === editingServer.id ? { 
        ...s, ...newConfig 
      } as ServerConfig : s);
    } else {
      const newServer: ServerConfig = {
        id: 'srv-' + Date.now(),
        ...newConfig
      } as ServerConfig;
      updatedServers = [...servers, newServer];
    }

    localStorage.setItem('all_servers', JSON.stringify(updatedServers));
    setServers(updatedServers);
    setIsModalOpen(false);
    
    // Update active server if it was the one edited
    const active = JSON.parse(localStorage.getItem('active_server') || 'null');
    if (active && editingServer && active.id === editingServer.id) {
       localStorage.setItem('active_server', JSON.stringify(updatedServers.find(s => s.id === editingServer.id)));
    }
    
    window.dispatchEvent(new Event('storage'));
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm(t('confirmDelete'))) return;

    const updated = servers.filter(s => s.id !== id);
    localStorage.setItem('all_servers', JSON.stringify(updated));
    setServers(updated);
    
    const active = JSON.parse(localStorage.getItem('active_server') || 'null');
    if (active && active.id === id) {
      localStorage.removeItem('active_server');
    }
    
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className="p-12 max-w-5xl mx-auto min-h-full">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2 tracking-tight uppercase italic">{t('servers')}</h1>
          <p className="text-gray-500 tracking-wider uppercase text-xs font-bold">{t('manageConnections')}</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xl shadow-blue-600/10 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          {t('addServer')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servers.map((server) => {
          const isActive = JSON.parse(localStorage.getItem('active_server') || 'null')?.id === server.id;
          return (
            <div 
              key={server.id}
              className={`group relative p-8 rounded-3xl bg-[#141414] border transition-all cursor-pointer overflow-hidden ${
                isActive ? 'border-blue-600 ring-1 ring-blue-600/50' : 'border-white/5 hover:border-white/20'
              }`}
              onClick={() => onSelect(server)}
            >
              {isActive && (
                <div className="absolute top-4 right-16 px-3 py-1 rounded-full bg-blue-600 text-[10px] font-black uppercase tracking-widest animate-pulse">
                  {t('active')}
                </div>
              )}
              
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={(e) => openEditModal(server, e)} className="p-2 rounded-lg bg-white/5 hover:bg-blue-600/20 text-gray-500 hover:text-blue-500 transition-all">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={(e) => handleDelete(server.id, e)} className="p-2 rounded-lg bg-white/5 hover:bg-red-600/20 text-gray-500 hover:text-red-500 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border transition-all ${
                  isActive ? 'bg-blue-600 text-white border-blue-400' : 'bg-white/5 text-gray-500 border-white/10'
                }`}>
                  <Server className="w-8 h-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold mb-1 truncate">{server.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 flex items-center gap-1.5 font-mono">
                    <Globe className="w-3.5 h-3.5" />
                    {server.url}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs text-green-500 font-bold uppercase tracking-widest">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      {t('online')}
                    </span>
                    <span className="text-xs text-gray-600 font-bold uppercase tracking-widest">
                      {server.username}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#141414] bg-[#2a2a2a] overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="user" />
                    </div>
                  ))}
                </div>
                <button className={`px-5 py-2 rounded-xl transition-all text-xs font-bold uppercase tracking-widest ${
                  isActive ? 'bg-blue-600/10 text-blue-500' : 'bg-white/5 text-gray-400 group-hover:bg-blue-600 group-hover:text-white'
                }`}>
                  {isActive ? t('active') : t('connect')}
                </button>
              </div>
            </div>
          );
        })}

        <div 
          onClick={openAddModal}
          className="p-8 rounded-3xl border-2 border-dashed border-white/5 hover:border-blue-600/30 flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 transition-all cursor-pointer min-h-[260px] bg-white/[0.01]"
        >
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <Plus className="w-8 h-8" />
          </div>
          <span className="font-bold uppercase tracking-widest">{t('addServer')}</span>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full max-w-2xl glass rounded-[2.5rem] p-10 border border-white/10 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black italic tracking-tight underline decoration-blue-600 decoration-4 underline-offset-4">
                {editingServer ? t('editServer') : t('addServer')}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 rounded-full hover:bg-white/5 text-gray-500">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('serverName')}</label>
                <input 
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                  placeholder="Home Media"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">Protocol</label>
                <select 
                  value={formProtocol}
                  onChange={(e) => {
                    const p = e.target.value as 'http' | 'https';
                    setFormProtocol(p);
                    setFormPort(p === 'https' ? '443' : '8096');
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="https">HTTPS</option>
                  <option value="http">HTTP</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('host')}</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    value={formHost}
                    onChange={(e) => setFormHost(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="emby.yourdomain.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('port')}</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    value={formPort}
                    onChange={(e) => setFormPort(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="443"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('path')}</label>
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    value={formPath}
                    onChange={(e) => setFormPath(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="/emby"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('username')}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="admin"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="password"
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="md:col-span-2 flex gap-4 mt-6">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 rounded-2xl font-bold bg-white/5 hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
                >
                  {t('cancel')}
                </button>
                <button 
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black transition-all shadow-xl shadow-blue-600/20 active:scale-95 uppercase tracking-widest text-xs"
                >
                  <Save className="w-5 h-5" />
                  {t('save')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServerManager;
