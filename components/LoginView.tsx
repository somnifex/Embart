
import React, { useState } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { PlayCircle, Globe, ShieldCheck, ArrowRight, User, Lock, Hash, Link as LinkIcon } from 'lucide-react';
import { ServerConfig } from '../types';

interface LoginViewProps {
  onLogin: (config: Partial<ServerConfig>) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const { t } = useTranslation();
  
  const [protocol, setProtocol] = useState<'http' | 'https'>('https');
  const [host, setHost] = useState('');
  const [port, setPort] = useState('443');
  const [path, setPath] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [serverName, setServerName] = useState('');

  const handleLogin = () => {
    if (!host || !username) return;
    
    onLogin({
      name: serverName || host,
      protocol,
      host,
      port,
      path,
      username,
      password
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#050505]">
      {/* Animated Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>

      <div className="w-full max-w-xl relative z-10 p-10 glass rounded-[2.5rem] border border-white/10 shadow-2xl">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-600/20">
            <PlayCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase italic underline decoration-blue-600 decoration-4 underline-offset-4">EMBART</h1>
          <p className="text-gray-500 text-sm tracking-widest uppercase font-bold">{t('welcome')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Server Info Group */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex gap-4">
              <div className="w-24 shrink-0">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('protocol')}</label>
                <select 
                  value={protocol}
                  onChange={(e) => {
                    const p = e.target.value as 'http' | 'https';
                    setProtocol(p);
                    setPort(p === 'https' ? '443' : '8096');
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="https">HTTPS</option>
                  <option value="http">HTTP</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('host')}</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="text"
                    value={host}
                    onChange={(e) => setHost(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="emby.example.com"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
               <div className="w-24 shrink-0">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('port')}</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <input 
                    type="text"
                    value={port}
                    onChange={(e) => setPort(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="443"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('path')}</label>
                <div className="relative">
                  <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="text"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="/emby"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Auth Group */}
          <div className="space-y-4 md:col-span-2 pt-4 border-t border-white/5">
             <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('username')}</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="admin"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('password')}</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>
          </div>

           <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2 ml-1">{t('serverName')}</label>
            <input 
              type="text"
              value={serverName}
              onChange={(e) => setServerName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all"
              placeholder="Home Media"
            />
          </div>
        </div>

        <button 
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-500 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-600/20 group active:scale-95"
        >
          {t('login')}
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
            Embart v1.2.4 {t('buildStable')} • {t('embyConnectEnabled')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
