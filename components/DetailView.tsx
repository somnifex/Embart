
import React, { useState, useMemo } from 'react';
import { MediaItem, Episode, ServerConfig } from '../types';
import { Play, ChevronLeft, Star, Clock, Calendar, ListPlus, Heart, CheckCircle, Info } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { EmbyService } from '../services/emby';

interface DetailViewProps {
  item: MediaItem;
  onBack: () => void;
  onPlay: (item: MediaItem) => void;
}

const DetailView: React.FC<DetailViewProps> = ({ item, onBack, onPlay }) => {
  const { t } = useTranslation();
  const [isFavorite, setIsFavorite] = useState(item.isFavorite || false);
  const [isPlayed, setIsPlayed] = useState(item.isPlayed || false);

  const emby = useMemo(() => {
    const server: ServerConfig = JSON.parse(localStorage.getItem('active_server') || '{}');
    return new EmbyService(server);
  }, []);

  const toggleFavorite = () => {
    const newVal = !isFavorite;
    setIsFavorite(newVal);
    emby.toggleFavorite(item.id, newVal);
  };

  const toggleWatched = () => {
    const newVal = !isPlayed;
    setIsPlayed(newVal);
    emby.markPlayed(item.id, newVal);
  };

  const episodes: Episode[] = [
    { id: 'ep1', name: 'When You\'re Lost in the Darkness', index: 1, overview: 'Twenty years after a fungal outbreak, Joel and Tess are hired to smuggle a 14-year-old girl named Ellie.', runtime: 3300 },
    { id: 'ep2', name: 'Infected', index: 2, overview: 'Joel, Tess, and Ellie travel through a long-abandoned and flooded Boston hotel.', runtime: 3100 },
    { id: 'ep3', name: 'Long, Long Time', index: 3, overview: 'A survivalist meets a stranger, leading to an unlikely and decades-spanning relationship.', runtime: 4500 },
  ];

  return (
    <div className="relative min-h-full pb-20">
      <div className="absolute inset-0 h-[80vh] overflow-hidden">
        <img src={`https://picsum.photos/seed/${item.id}-bg/1920/1080`} className="w-full h-full object-cover opacity-20 blur-xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/90 to-[#0a0a0a]"></div>
      </div>

      <div className="relative pt-12 px-12">
        <button onClick={onBack} className="mb-12 group flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 transition-all text-sm font-bold border border-white/5">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {t('back')}
        </button>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="w-80 shrink-0 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)] border border-white/10 relative group">
            <img src={item.posterUrl} className="w-full aspect-[2/3] object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <button onClick={() => onPlay(item)} className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-all shadow-xl shadow-blue-600/40">
                 <Play className="w-10 h-10 fill-white ml-1" />
               </button>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <span className="px-4 py-1 rounded-full bg-blue-600 text-[10px] font-black uppercase italic tracking-widest">{t(item.type.toLowerCase())}</span>
              <div className="flex items-center gap-2 text-yellow-500 bg-yellow-500/10 px-4 py-1 rounded-full border border-yellow-500/20">
                <Star className="w-4 h-4 fill-yellow-500" />
                <span className="text-sm font-black tracking-tight">{item.rating}</span>
              </div>
              {item.resolution === '4K' && <span className="px-4 py-1 rounded-full bg-white/5 text-[10px] font-black tracking-widest border border-white/10">4K ULTRA HD</span>}
              {item.isHDR && <span className="px-4 py-1 rounded-full bg-white/5 text-[10px] font-black tracking-widest border border-white/10 text-orange-500">HDR10+</span>}
            </div>

            <h1 className="text-8xl font-black mb-10 tracking-tighter leading-none italic uppercase underline decoration-blue-600 decoration-[16px] underline-offset-[16px]">
              {item.name}
            </h1>

            <div className="flex flex-wrap gap-8 mb-12 text-gray-400 text-sm font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2.5"><Calendar className="w-4 h-4 text-blue-500" /> {item.year}</div>
              <div className="flex items-center gap-2.5"><Clock className="w-4 h-4 text-blue-500" /> {item.runtime || 148} {t('mins')}</div>
              <div className="flex items-center gap-2.5"><Info className="w-4 h-4 text-blue-500" /> {t('genreAction')}, {t('genreDrama')}</div>
            </div>

            <p className="text-2xl text-gray-300 mb-14 leading-relaxed max-w-4xl font-medium tracking-tight">
              {item.overview || t('experienceJourney')}
            </p>

            <div className="flex flex-wrap gap-5 mb-24">
              <button onClick={() => onPlay(item)} className="flex items-center gap-4 px-12 py-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xl transition-all shadow-[0_20px_50px_rgba(37,99,235,0.3)] active:scale-95">
                <Play className="w-8 h-8 fill-white ml-1" />
                {t('play')}
              </button>
              <button 
                onClick={toggleFavorite}
                className={`flex items-center gap-3 px-8 py-6 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/5 transition-all group ${isFavorite ? 'border-red-500/50 bg-red-500/10' : ''}`}
              >
                <Heart className={`w-6 h-6 transition-all group-active:scale-125 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                {t('favorite')}
              </button>
              <button 
                onClick={toggleWatched}
                className={`flex items-center gap-3 px-8 py-6 rounded-2xl bg-white/5 hover:bg-white/10 text-white font-bold border border-white/5 transition-all group ${isPlayed ? 'border-green-500/50 bg-green-500/10' : ''}`}
              >
                <CheckCircle className={`w-6 h-6 transition-all group-active:scale-125 ${isPlayed ? 'fill-green-500 text-green-500' : ''}`} />
                {t('markWatched')}
              </button>
            </div>

            {item.type === 'Series' && (
              <div className="animate-in slide-in-from-bottom-12 duration-700">
                <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/10">
                  <h2 className="text-4xl font-black italic uppercase tracking-tighter">{t('episodes')}</h2>
                  <select className="bg-[#1a1a1a] border border-white/10 rounded-2xl px-6 py-3 text-sm font-black italic outline-none cursor-pointer focus:border-blue-500 transition-all uppercase tracking-widest">
                    <option>{t('seasons')} 1</option>
                    <option>{t('seasons')} 2</option>
                  </select>
                </div>
                <div className="grid gap-6">
                  {episodes.map(ep => (
                    <div key={ep.id} onClick={() => onPlay(item)} className="group flex gap-8 p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-blue-500/40 transition-all cursor-pointer">
                      <div className="w-64 aspect-video rounded-2xl overflow-hidden shrink-0 relative shadow-lg">
                        <img src={`https://picsum.photos/seed/${ep.id}/480/270`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play className="w-10 h-10 fill-white" />
                        </div>
                      </div>
                      <div className="flex-1 py-1">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-2xl font-black italic tracking-tight group-hover:text-blue-500 transition-colors uppercase">
                            {ep.index}. {ep.name}
                          </h3>
                          <span className="text-xs font-black text-gray-500 tracking-widest bg-white/5 px-3 py-1 rounded-full uppercase">{Math.round(ep.runtime / 60)} {t('mins')}</span>
                        </div>
                        <p className="text-lg text-gray-400 font-medium leading-relaxed line-clamp-2">{ep.overview}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;
