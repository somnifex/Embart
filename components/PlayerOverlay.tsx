
import React, { useState, useEffect } from 'react';
import { MediaItem, PlaybackQuality, SubtitleStyle, Chapter, CastDevice } from '../types';
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, Maximize, X, 
  Subtitles, Settings, Layers, Palette, List, Activity, Info,
  Cast, MonitorSmartphone, Minimize2
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { MPVBridge } from '../services/mpv';
import { EmbyService } from '../services/emby';

interface PlayerOverlayProps {
  item: MediaItem | null;
  onClose: () => void;
}

const PlayerOverlay: React.FC<PlayerOverlayProps> = ({ item, onClose }) => {
  const { t } = useTranslation();
  const [showControls, setShowControls] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(item?.runtime ? item.runtime * 60 : 7200); 
  const [activeTab, setActiveTab] = useState<'tracks' | 'quality' | 'style' | 'chapters' | 'cast'>('tracks');
  const [showMenu, setShowMenu] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [volume, setVolume] = useState(100);

  // Initialize Emby Service for session reporting
  const activeServer = JSON.parse(localStorage.getItem('active_server') || '{}');
  const emby = new EmbyService(activeServer);

  useEffect(() => {
    if (item) {
      emby.startSession(item);
      // Sync initial position if it exists
      if (item.playbackPositionTicks) {
        const seconds = Math.floor(item.playbackPositionTicks / 10000000); // Emby ticks to seconds
        MPVBridge.sendCommand({ type: 'seek', payload: seconds });
      }
    }

    const interval = setInterval(() => {
      if (item && !isPlaying) {
        emby.reportProgress(item, currentTime * 10000000, true);
      } else if (item) {
        emby.reportProgress(item, currentTime * 10000000, false);
      }
    }, 5000);

    const unbindTime = MPVBridge.onPropertyChange('time-pos', (val) => setCurrentTime(val));
    const unbindPause = MPVBridge.onPropertyChange('pause', (val) => setIsPlaying(!val));

    return () => {
      clearInterval(interval);
      unbindTime();
      unbindPause();
      if (item) emby.stopSession(item, currentTime * 10000000);
    };
  }, [item]);

  useEffect(() => {
    let timeout: number;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = window.setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  const togglePlay = () => {
    MPVBridge.sendCommand({ type: isPlaying ? 'pause' : 'resume', payload: null });
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = Math.floor(percent * duration);
    MPVBridge.sendCommand({ type: 'seek', payload: newTime });
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h > 0 ? `${h}:` : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const castDevices: CastDevice[] = [
    { id: 'd1', name: 'Living Room TV', type: 'Emby', status: 'Idle' },
    { id: 'd2', name: 'Master Bedroom', type: 'DLNA', status: 'Idle' },
    { id: 'd3', name: 'NEXUS-SHIELD', type: 'Chromecast', status: 'Playing' },
  ];

  const chapters: Chapter[] = [
    { id: '1', name: 'Prologue', startTicks: 0 },
    { id: '2', name: 'The Discovery', startTicks: 900 },
    { id: '3', name: 'Into the Void', startTicks: 1800 },
    { id: '4', name: 'Final Stand', startTicks: 5400 },
  ];

  return (
    <div className={`absolute inset-0 z-50 transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0 cursor-none'}`}>
      
      {/* Stats for Nerds */}
      {showStats && (
        <div className="absolute top-24 left-8 p-6 glass rounded-2xl border border-white/10 z-[60] w-72 animate-in fade-in slide-in-from-left-4">
          <div className="flex items-center gap-2 mb-4 text-blue-500">
            <Activity className="w-4 h-4" />
            <h3 className="text-xs font-black uppercase tracking-widest">{t('stats')}</h3>
          </div>
          <div className="space-y-3 font-mono text-[10px]">
            <div className="flex justify-between"><span className="text-gray-500 uppercase">Codec</span> <span className="text-white">{item?.videoCodec || 'HEVC'}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 uppercase">Res</span> <span className="text-white">{item?.resolution || '4K'}</span></div>
            <div className="flex justify-between"><span className="text-gray-500 uppercase">Bitrate</span> <span className="text-white">48.2 Mbps</span></div>
            <div className="flex justify-between"><span className="text-gray-500 uppercase">Method</span> <span className="text-green-500 font-bold uppercase tracking-widest">Direct Play</span></div>
            <div className="pt-2 mt-2 border-t border-white/5 flex flex-col gap-1">
               <span className="text-gray-500 uppercase">{t('transcodeReason')}</span>
               <span className="text-red-400 font-bold">N/A (Native Stream)</span>
            </div>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <div className="absolute top-0 inset-x-0 p-10 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-6">
          <button onClick={onClose} className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all text-white">
            <X className="w-7 h-7" />
          </button>
          <div>
            <h2 className="text-2xl font-black italic uppercase tracking-tight">{item?.name}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="px-1.5 py-0.5 rounded bg-blue-600 text-[10px] font-black italic">{item?.resolution || 'HD'}</span>
              {item?.isHDR && <span className="px-1.5 py-0.5 rounded bg-orange-600 text-[10px] font-black">HDR</span>}
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Direct Stream • {item?.videoCodec || 'H264'}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => { setActiveTab('cast'); setShowMenu(true); }} className={`p-4 rounded-2xl transition-all ${activeTab === 'cast' && showMenu ? 'bg-blue-600 text-white' : 'bg-white/10 text-white/60 hover:text-white'}`}>
            <Cast className="w-6 h-6" />
          </button>
          <button onClick={() => setShowStats(!showStats)} className={`p-4 rounded-2xl transition-all ${showStats ? 'bg-blue-600 text-white' : 'bg-white/10 text-white/60'}`}>
            <Activity className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Menus Overlay */}
      {showMenu && (
        <div className="absolute bottom-32 right-8 w-[28rem] glass rounded-[2rem] p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-4 border border-white/10">
          <div className="flex gap-2 mb-8 p-1 bg-white/5 rounded-2xl overflow-x-auto no-scrollbar">
            {['tracks', 'quality', 'style', 'chapters', 'cast'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 min-w-[5rem] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
              >
                {t(tab)}
              </button>
            ))}
          </div>

          <div className="max-h-[30rem] overflow-y-auto no-scrollbar space-y-6">
            {activeTab === 'cast' && (
              <div className="space-y-3">
                 <p className="text-[10px] font-black text-gray-600 uppercase mb-4 tracking-widest">{t('castTo')}</p>
                 {castDevices.map(device => (
                    <button key={device.id} onClick={() => alert(`Casting to ${device.name}`)} className="w-full flex items-center justify-between p-5 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500">
                             <MonitorSmartphone className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                             <h4 className="font-bold text-sm italic uppercase tracking-tight">{device.name}</h4>
                             <p className="text-[10px] text-gray-500 uppercase font-black">{device.type}</p>
                          </div>
                       </div>
                       {device.status === 'Playing' && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>}
                    </button>
                 ))}
              </div>
            )}
            
            {activeTab === 'chapters' && (
              <div className="space-y-2">
                {chapters.map(ch => (
                  <button key={ch.id} onClick={() => MPVBridge.sendCommand({type:'seek', payload: ch.startTicks})} className="w-full group flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#2a2a2a] flex items-center justify-center text-[10px] font-black group-hover:bg-blue-600 transition-colors">CH</div>
                      <span className="font-bold italic uppercase tracking-tight">{ch.name}</span>
                    </div>
                    <span className="font-mono text-xs text-gray-500">{formatTime(ch.startTicks)}</span>
                  </button>
                ))}
              </div>
            )}
            
            {activeTab === 'tracks' && (
              <div className="space-y-6">
                 <div>
                  <p className="text-[10px] font-black text-gray-600 uppercase mb-3 tracking-widest">{t('audio')}</p>
                  <button className="w-full text-left px-5 py-4 rounded-2xl bg-blue-600/20 text-blue-500 font-black text-sm border border-blue-500/30">English (DTS-HD 7.1)</button>
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-600 uppercase mb-3 tracking-widest">{t('subtitles')}</p>
                  <div className="space-y-2">
                    <button className="w-full text-left px-5 py-4 rounded-2xl hover:bg-white/5 text-gray-500 text-sm font-bold">None</button>
                    <button className="w-full text-left px-5 py-4 rounded-2xl bg-blue-600/20 text-blue-500 font-black text-sm border border-blue-500/30">Chinese (Simplified) - ASS</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'quality' && (
              <div className="space-y-2">
                {['direct', '1080p-10m', '720p-4m'].map(q => (
                  <button key={q} className={`w-full text-left px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs ${q === 'direct' ? 'bg-blue-600 text-white' : 'hover:bg-white/5 text-gray-500'}`}>
                    {q === 'direct' ? t('original') : q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="absolute bottom-0 inset-x-0 p-10 pt-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
        <div 
          onClick={handleSeek}
          className="group relative w-full h-2 bg-white/10 rounded-full mb-10 cursor-pointer overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 bg-blue-600 rounded-full transition-all duration-300" style={{ width: `${(currentTime / duration) * 100}%` }}>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-xl scale-0 group-hover:scale-100 transition-transform"></div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={togglePlay} className="w-16 h-16 flex items-center justify-center rounded-full bg-white text-black hover:scale-110 transition-all shadow-2xl">
              {isPlaying ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black ml-1" />}
            </button>
            <div className="flex items-center gap-4">
              <button onClick={() => MPVBridge.sendCommand({type:'seek', payload: Math.max(0, currentTime - 10)})} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><SkipBack className="w-7 h-7" /></button>
              <button onClick={() => MPVBridge.sendCommand({type:'seek', payload: Math.min(duration, currentTime + 10)})} className="p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"><SkipForward className="w-7 h-7" /></button>
            </div>
            <div className="h-10 w-px bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-white font-black font-mono text-xl tracking-tighter">
                {formatTime(currentTime)} <span className="text-white/20">/</span> {formatTime(duration)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl group/vol">
              <Volume2 className="w-6 h-6 text-white/40" />
              <input 
                type="range" 
                min="0" max="100" 
                value={volume}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setVolume(val);
                  MPVBridge.sendCommand({type:'set-volume', payload: val});
                }}
                className="w-24 h-1 bg-white/10 rounded-full appearance-none accent-blue-600 cursor-pointer"
              />
            </div>
            <button className="p-5 rounded-2xl text-white/40 hover:text-white hover:bg-white/5 transition-all">
              <Minimize2 className="w-7 h-7" />
            </button>
            <button onClick={() => setShowMenu(!showMenu)} className={`p-5 rounded-2xl transition-all ${showMenu ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/30' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
              <Settings className="w-7 h-7" />
            </button>
            <button onClick={() => alert('Full screen simulation triggered')} className="p-5 rounded-2xl text-white/40 hover:text-white hover:bg-white/5 transition-all">
              <Maximize className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerOverlay;
