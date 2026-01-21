
import React from 'react';
import { ServerConfig, MediaItem } from '../types';
import { useTranslation } from '../context/LanguageContext';
import { Play, Star, CheckCircle } from 'lucide-react';

interface LibraryViewProps {
  server: ServerConfig | null;
  onSelectItem: (item: MediaItem) => void;
}

const mockLibrary: MediaItem[] = [
  { id: 'cw-1', name: 'The Last of Us', type: 'Series', posterUrl: 'https://picsum.photos/seed/tlou/300/450', year: 2023, rating: '8.8', playbackPositionTicks: 1200, totalTicks: 3600, unwatchedCount: 4, resolution: '4K', isHDR: true },
  { id: '1', name: 'Interstellar', type: 'Movie', posterUrl: 'https://picsum.photos/seed/movie1/300/450', year: 2014, rating: '8.7', resolution: '4K', isHDR: true, videoCodec: 'HEVC' },
  { id: '2', name: 'Inception', type: 'Movie', posterUrl: 'https://picsum.photos/seed/movie2/300/450', year: 2010, rating: '8.8', isPlayed: true },
  { id: '3', name: 'Succession', type: 'Series', posterUrl: 'https://picsum.photos/seed/succ/300/450', year: 2018, rating: '8.9', unwatchedCount: 12 },
  { id: '4', name: 'Blade Runner 2049', type: 'Movie', posterUrl: 'https://picsum.photos/seed/movie4/300/450', year: 2017, rating: '8.0', resolution: '1080p' },
  { id: '5', name: 'The Bear', type: 'Series', posterUrl: 'https://picsum.photos/seed/bear/300/450', year: 2022, rating: '8.6', unwatchedCount: 8 },
];

const MediaCard: React.FC<{ item: MediaItem, onClick: () => void }> = ({ item, onClick }) => {
  const progress = item.totalTicks ? (item.playbackPositionTicks || 0) / item.totalTicks * 100 : 0;
  
  return (
    <div className="group cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/5 shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:border-blue-500/50">
        <img src={item.posterUrl} alt={item.name} className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-40" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {item.resolution === '4K' && <span className="px-1.5 py-0.5 rounded bg-blue-600 text-[10px] font-black italic">4K</span>}
          {item.isHDR && <span className="px-1.5 py-0.5 rounded bg-orange-600 text-[10px] font-black">HDR</span>}
          {item.unwatchedCount && <span className="px-2 py-0.5 rounded-full bg-red-600 text-[10px] font-black">{item.unwatchedCount}</span>}
          {item.isPlayed && <CheckCircle className="w-5 h-5 text-green-500 fill-green-500/20" />}
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-600/30">
            <Play className="w-8 h-8 fill-white ml-1" />
          </div>
        </div>

        {/* Progress Bar */}
        {progress > 0 && (
          <div className="absolute bottom-0 inset-x-0 h-1.5 bg-white/20">
            <div className="h-full bg-blue-600" style={{ width: `${progress}%` }}></div>
          </div>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-sm font-bold truncate group-hover:text-blue-500 transition-colors uppercase tracking-tight italic">{item.name}</h3>
        <p className="text-xs text-gray-500">{item.year} • {item.type}</p>
      </div>
    </div>
  );
};

const LibraryView: React.FC<LibraryViewProps> = ({ server, onSelectItem }) => {
  const { t } = useTranslation();
  const continueWatching = mockLibrary.filter(i => i.playbackPositionTicks && i.playbackPositionTicks > 0);
  const movies = mockLibrary.filter(i => i.type === 'Movie');
  const series = mockLibrary.filter(i => i.type === 'Series');

  return (
    <div className="p-12 space-y-16">
      {/* Continue Watching Section */}
      {continueWatching.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-4 underline-offset-4">{t('continueWatching')}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
            {continueWatching.map(item => <MediaCard key={item.id} item={item} onClick={() => onSelectItem(item)} />)}
          </div>
        </section>
      )}

      {/* Movies Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-4 underline-offset-4">{t('movies')}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
          {movies.map(item => <MediaCard key={item.id} item={item} onClick={() => onSelectItem(item)} />)}
        </div>
      </section>

      {/* Series Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-4 underline-offset-4">{t('series')}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
          {series.map(item => <MediaCard key={item.id} item={item} onClick={() => onSelectItem(item)} />)}
        </div>
      </section>
    </div>
  );
};

export default LibraryView;
