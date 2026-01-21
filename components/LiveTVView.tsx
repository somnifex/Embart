
import React, { useState } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Tv, Play, Radio, Calendar, Search } from 'lucide-react';
import { LiveChannel, MediaItem } from '../types';

const mockChannels: LiveChannel[] = [
  { id: 'ch1', name: 'HBO HD', number: '101', logo: 'https://picsum.photos/seed/hbo/80/80', currentProgram: 'The White Lotus', programProgress: 45 },
  { id: 'ch2', name: 'Discovery', number: '204', logo: 'https://picsum.photos/seed/disc/80/80', currentProgram: 'Deadliest Catch', programProgress: 12 },
  { id: 'ch3', name: 'BBC News', number: '010', logo: 'https://picsum.photos/seed/bbc/80/80', currentProgram: 'Global Report', programProgress: 88 },
  { id: 'ch4', name: 'CNN International', number: '011', logo: 'https://picsum.photos/seed/cnn/80/80', currentProgram: 'The Lead', programProgress: 30 },
];

interface LiveTVViewProps {
  onPlay: (item: MediaItem) => void;
}

const LiveTVView: React.FC<LiveTVViewProps> = ({ onPlay }) => {
  const { t } = useTranslation();
  const [selectedChannel, setSelectedChannel] = useState(mockChannels[0]);

  const handlePlayChannel = (channel: LiveChannel) => {
    const mediaItem: MediaItem = {
      id: channel.id,
      name: channel.name,
      type: 'Channel',
      posterUrl: channel.logo,
      overview: `Now Playing: ${channel.currentProgram}`,
      resolution: '1080p'
    };
    onPlay(mediaItem);
  };

  return (
    <div className="flex h-full animate-in fade-in duration-500">
      <div className="flex-1 p-12 overflow-y-auto custom-scrollbar no-scrollbar">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-5xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-[10px] underline-offset-8">
            {t('livetv')}
          </h1>
          <div className="relative w-80">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-14 pr-6 text-sm font-bold placeholder:text-gray-700 outline-none focus:border-blue-500 transition-all" placeholder={t('search')} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockChannels.map(channel => (
            <div 
              key={channel.id}
              onClick={() => setSelectedChannel(channel)}
              className={`group relative p-8 rounded-[2.5rem] border transition-all cursor-pointer ${
                selectedChannel.id === channel.id ? 'bg-blue-600/10 border-blue-600' : 'bg-white/5 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-3xl overflow-hidden bg-black shrink-0 border border-white/10 shadow-xl group-hover:scale-110 transition-transform">
                  <img src={channel.logo} alt={channel.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-blue-500 font-black text-xs uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded">{channel.number}</span>
                    <h3 className="text-xl font-black italic uppercase tracking-tight truncate">{channel.name}</h3>
                  </div>
                  <p className="text-sm text-gray-400 font-black truncate mb-4 uppercase tracking-tight">{channel.currentProgram}</p>
                  
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-1">
                    <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${channel.programProgress}%` }}></div>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handlePlayChannel(channel); }}
                  className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl shadow-blue-600/30 -ml-4"
                >
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-[28rem] bg-[#0e0e0e] border-l border-white/5 flex flex-col pt-12 overflow-hidden">
        <div className="px-10 mb-10 flex items-center gap-4 text-blue-500">
          <Calendar className="w-7 h-7" />
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">{t('epg')}</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto px-10 space-y-6 custom-scrollbar no-scrollbar pb-10">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={`p-6 rounded-[2rem] border transition-all cursor-pointer ${i === 0 ? 'bg-blue-600/10 border-blue-600' : 'bg-white/5 border-white/5 hover:border-white/20'}`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">
                  {i === 0 ? t('liveNow') : `${12 + i}:00 PM`}
                </p>
                <span className="text-[10px] font-black text-gray-600 uppercase">30 {t('mins').toUpperCase()}</span>
              </div>
              <h4 className="font-black italic text-lg mb-2 uppercase tracking-tight">{i === 0 ? selectedChannel.currentProgram : `${t('channels')} Schedule ${i + 1}`}</h4>
              <p className="text-sm text-gray-500 font-medium leading-relaxed line-clamp-2">{t('broadcastDesc')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTVView;
