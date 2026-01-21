
import React, { useState, useEffect } from 'react';
import { HardDrive, Palette, Cloud, Globe, Smartphone, Shield, Zap, Monitor, Terminal, Database, Key, Check } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { Language } from '../types';

const SettingsView: React.FC = () => {
  const { t, language, setLanguage } = useTranslation();
  const [activeTab, setActiveTab] = useState<'ui' | 'playback' | 'network' | 'desktop'>('ui');
  const [hwDec, setHwDec] = useState(localStorage.getItem('setting_hwdec') || 'auto');
  const [theme, setTheme] = useState(localStorage.getItem('setting_theme') || 'dark');
  const [hdr, setHdr] = useState(localStorage.getItem('setting_hdr') === 'true');
  
  const deviceName = 'EMBART-DESKTOP-WIN11';
  const deviceId = 'EMBART-' + Math.random().toString(36).substring(7).toUpperCase();

  useEffect(() => {
    localStorage.setItem('setting_hwdec', hwDec);
    localStorage.setItem('setting_theme', theme);
    localStorage.setItem('setting_hdr', hdr.toString());
  }, [hwDec, theme, hdr]);

  const tabs = [
    { id: 'ui', label: t('general'), icon: Palette },
    { id: 'playback', label: t('playback'), icon: Zap },
    { id: 'network', label: t('network'), icon: Globe },
    { id: 'desktop', label: t('desktop'), icon: Monitor },
  ];

  return (
    <div className="p-16 max-w-6xl mx-auto pb-40 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex items-end justify-between mb-20">
        <div>
          <h1 className="text-7xl font-black mb-6 tracking-tighter uppercase italic underline decoration-blue-600 decoration-[16px] underline-offset-[20px]">
            {t('settings')}
          </h1>
          <p className="text-gray-500 font-black uppercase tracking-[0.4em] text-[10px] ml-1">Embart Client Build • Stable v1.2.4</p>
        </div>
      </div>

      <div className="flex gap-16">
        <div className="w-72 shrink-0 flex flex-col gap-3">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-5 px-8 py-5 rounded-3xl transition-all duration-300 transform active:scale-95 ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)]' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5'
              }`}
            >
              <tab.icon className={`w-6 h-6 transition-all ${activeTab === tab.id ? 'scale-110' : ''}`} />
              <span className="font-black italic uppercase tracking-wider text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 glass rounded-[3.5rem] p-16 border border-white/5 min-h-[650px] shadow-2xl">
          
          {activeTab === 'ui' && (
            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('appLanguage')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">Global localization settings</p>
                </div>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-black/40 border-2 border-white/5 rounded-2xl px-8 py-4 text-xs font-black italic outline-none focus:border-blue-600 transition-all uppercase tracking-widest cursor-pointer"
                >
                  <option value="en">ENGLISH (US)</option>
                  <option value="zh-CN">简体中文 (CN)</option>
                  <option value="fr">FRANÇAIS (FR)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('themeMode')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('visualStyle')}</p>
                </div>
                <div className="flex gap-3 p-2 bg-black/40 rounded-3xl border border-white/5">
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest italic transition-all ${theme === 'dark' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
                  >
                    Dark
                  </button>
                  <button 
                    onClick={() => setTheme('oled')}
                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest italic transition-all ${theme === 'oled' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
                  >
                    OLED Black
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'playback' && (
            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-500">
               <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('hwAccel')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('gpuUsage')}</p>
                </div>
                <select 
                  value={hwDec}
                  onChange={(e) => setHwDec(e.target.value)}
                  className="bg-black/40 border-2 border-white/5 rounded-2xl px-8 py-4 text-xs font-black italic outline-none focus:border-blue-600 transition-all uppercase tracking-widest cursor-pointer"
                >
                  <option value="auto">AUTO (RECOMMENDED)</option>
                  <option value="d3d11va">D3D11VA (WINDOWS)</option>
                  <option value="dxva2">DXVA2</option>
                  <option value="no">DISABLED</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('hdrPassthrough')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('nativeHDR')}</p>
                </div>
                <button 
                  onClick={() => setHdr(!hdr)}
                  className={`w-20 h-10 rounded-full transition-all duration-500 flex items-center px-1.5 ${hdr ? 'bg-blue-600' : 'bg-white/10'}`}
                >
                  <div className={`w-7 h-7 rounded-full bg-white shadow-xl transform transition-transform duration-300 ${hdr ? 'translate-x-10' : 'translate-x-0'}`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('audioEngine')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('wasapi')}</p>
                </div>
                <div className="flex items-center gap-3 text-green-500">
                   <Check className="w-5 h-5" />
                   <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t('bitstreamEnabled')}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'network' && (
             <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-500">
               <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('cloudSync')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('cloudDesc')}</p>
                </div>
                <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest italic hover:bg-blue-600 transition-all">{t('cloudConfig')}</button>
              </div>

               <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('maxBitrate')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('bandwidthLimit')}</p>
                </div>
                <select className="bg-black/40 border-2 border-white/5 rounded-2xl px-8 py-4 text-xs font-black italic outline-none uppercase tracking-widest cursor-pointer">
                  <option>{t('unlimited')} (4K)</option>
                  <option>100 MBPS</option>
                  <option>40 MBPS</option>
                  <option>10 MBPS (REMOTE)</option>
                </select>
              </div>
             </div>
          )}

          {activeTab === 'desktop' && (
            <div className="space-y-16 animate-in fade-in slide-in-from-right-8 duration-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('startupBehavior')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('launchOnLogin')}</p>
                </div>
                <button className="w-20 h-10 rounded-full bg-white/10 flex items-center px-1.5 cursor-pointer">
                  <div className="w-7 h-7 rounded-full bg-gray-500"></div>
                </button>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('discordPresence')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('discordDesc')}</p>
                </div>
                <div className="w-20 h-10 rounded-full bg-blue-600 flex items-center px-1.5 cursor-pointer">
                  <div className="w-7 h-7 rounded-full bg-white ml-auto"></div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tight mb-2">{t('externalController')}</h3>
                  <p className="text-xs text-gray-500 font-black uppercase tracking-widest">{t('controllerDesc')}</p>
                </div>
                <div className="w-20 h-10 rounded-full bg-blue-600 flex items-center px-1.5 cursor-pointer">
                  <div className="w-7 h-7 rounded-full bg-white ml-auto"></div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SettingsView;
