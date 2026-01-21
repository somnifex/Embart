
import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Music, Play, Disc, User, ListMusic, Heart } from 'lucide-react';
import { MusicAlbum, MediaItem } from '../types';

const mockAlbums: MusicAlbum[] = [
  { id: 'a1', name: 'Interstellar Soundtrack', artist: 'Hans Zimmer', coverUrl: 'https://picsum.photos/seed/zimmer/400/400', year: 2014 },
  { id: 'a2', name: 'Dawn FM', artist: 'The Weeknd', coverUrl: 'https://picsum.photos/seed/weeknd/400/400', year: 2022 },
  { id: 'a3', name: 'Random Access Memories', artist: 'Daft Punk', coverUrl: 'https://picsum.photos/seed/daft/400/400', year: 2013 },
  { id: 'a4', name: 'Tenet', artist: 'Ludwig Göransson', coverUrl: 'https://picsum.photos/seed/tenet/400/400', year: 2020 },
];

interface MusicViewProps {
  onPlay: (item: MediaItem) => void;
}

const MusicView: React.FC<MusicViewProps> = ({ onPlay }) => {
  const { t } = useTranslation();

  const handlePlayAlbum = (album: MusicAlbum) => {
    const mediaItem: MediaItem = {
      id: album.id,
      name: album.name,
      type: 'MusicAlbum',
      posterUrl: album.coverUrl,
      overview: `Artist: ${album.artist} • ${album.year}`,
      audioCodec: 'FLAC'
    };
    onPlay(mediaItem);
  };

  return (
    <div className="p-12 space-y-16 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-[10px] underline-offset-8">
            {t('music')}
          </h1>
          <p className="text-gray-500 mt-10 font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            {t('hiResAudioActive')} • 192kHz/24-bit
          </p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-black text-sm uppercase italic tracking-widest active:scale-95">
            <ListMusic className="w-5 h-5 text-blue-500" />
            {t('playlists')}
          </button>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-10 flex items-center gap-4">
          <Disc className="w-7 h-7 text-blue-600" />
          {t('albums')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-10">
          {mockAlbums.map(album => (
            <div key={album.id} className="group cursor-pointer" onClick={() => handlePlayAlbum(album)}>
              <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:scale-105 group-hover:border-blue-500/50 group-hover:shadow-blue-600/20">
                <img src={album.coverUrl} className="w-full h-full object-cover group-hover:opacity-40 transition-all duration-700" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_15px_30px_rgba(37,99,235,0.4)] transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <Play className="w-10 h-10 fill-white ml-1.5" />
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-lg font-black italic truncate uppercase tracking-tight group-hover:text-blue-500 transition-colors">{album.name}</h3>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mt-2">{album.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-12 border-t border-white/5">
        <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-10 flex items-center gap-4">
          <User className="w-7 h-7 text-blue-600" />
          {t('artists')}
        </h2>
        <div className="flex gap-12 overflow-x-auto no-scrollbar pb-10">
          {['Hans Zimmer', 'Daft Punk', 'Lana Del Rey', 'The Weeknd', 'Ludwig Göransson'].map(artist => (
            <div key={artist} className="flex flex-col items-center gap-6 shrink-0 group cursor-pointer">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/5 group-hover:border-blue-600 transition-all duration-500 shadow-xl p-1 bg-black">
                <img src={`https://picsum.photos/seed/${artist}/256/256`} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600 group-hover:text-white transition-colors text-center">{artist}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MusicView;
