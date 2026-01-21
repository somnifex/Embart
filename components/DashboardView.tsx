
import React, { useState } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Activity, Database, Users, Cpu, HardDrive, Terminal, RefreshCw, AlertTriangle, Loader2 } from 'lucide-react';
import { ServerConfig } from '../types';

interface DashboardViewProps {
  server: ServerConfig | null;
}

const DashboardView: React.FC<DashboardViewProps> = ({ server }) => {
  const { t } = useTranslation();
  const [isScanning, setIsScanning] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      alert(t('scanCompleted'));
    }, 5000);
  };

  return (
    <div className="p-12 space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter underline decoration-blue-600 decoration-8 underline-offset-8">
            {t('dashboard')}
          </h1>
          <p className="text-gray-500 mt-6 font-bold uppercase tracking-widest text-[10px]">
            {t('realtimeMonitoring')}: {server?.name}
          </p>
        </div>
        <button 
          onClick={startScan}
          disabled={isScanning}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 transition-all font-black text-xs uppercase italic shadow-xl shadow-blue-600/20"
        >
          {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          {isScanning ? t('scanning') : t('libraryScan')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: t('activeSessions'), value: '3', icon: Users, color: 'text-blue-500' },
          { label: t('cpuUsage'), value: isScanning ? '88%' : '14%', icon: Cpu, color: isScanning ? 'text-red-500' : 'text-green-500' },
          { label: t('memory'), value: isScanning ? '2.8 GB' : '1.2 GB', icon: Activity, color: 'text-purple-500' },
          { label: t('storageFree'), value: '4.2 TB', icon: HardDrive, color: 'text-orange-500' },
        ].map((stat, i) => (
          <div key={i} className="glass rounded-[2rem] p-8 border border-white/5">
            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-black italic tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass rounded-[2.5rem] p-10 border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black italic uppercase tracking-tight flex items-center gap-3">
              <Terminal className="w-5 h-5 text-blue-500" />
              {t('activeTranscodes')}
            </h3>
            <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-500 text-[10px] font-black uppercase">1 SESSION</span>
          </div>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-6">
              <div className="w-16 h-24 rounded-lg overflow-hidden shrink-0">
                <img src="https://picsum.photos/seed/trans/100/150" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm uppercase italic">Blade Runner 2049</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-3">User: admin • Nexus Player</p>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-orange-600/20 text-orange-500 text-[9px] font-black uppercase">
                     <AlertTriangle className="w-3 h-3" />
                     {t('transcodeReason')} (Subtitles)
                   </div>
                   <span className="text-[9px] font-mono text-gray-600">HEVC -> H264 (1080p)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-[2.5rem] p-10 border border-white/5">
          <h3 className="text-xl font-black italic uppercase tracking-tight mb-8 flex items-center gap-3">
            <Database className="w-5 h-5 text-blue-500" />
            {t('libraryStatus')}
          </h3>
          <div className="space-y-6">
            {[
              { label: t('moviesCount'), count: '1,240' },
              { label: t('seriesCount'), count: '85' },
              { label: t('episodesCount'), count: '4,102' },
              { label: t('tracksCount'), count: '12,491' },
            ].map(lib => (
              <div key={lib.label} className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{lib.label}</span>
                <span className="text-sm font-black italic">{lib.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
