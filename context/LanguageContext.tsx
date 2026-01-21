
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation & Brand
  library: { en: 'Library', 'zh-CN': '媒体库', fr: 'Bibliothèque' },
  livetv: { en: 'Live TV', 'zh-CN': '电视直播', fr: 'TV en direct' },
  music: { en: 'Music', 'zh-CN': '音乐', fr: 'Musique' },
  dashboard: { en: 'Dashboard', 'zh-CN': '仪表盘', fr: 'Tableau de bord' },
  settings: { en: 'Settings', 'zh-CN': '设置', fr: 'Paramètres' },
  search: { en: 'Search', 'zh-CN': '搜索', fr: 'Rechercher' },
  back: { en: 'Back', 'zh-CN': '返回', fr: 'Retour' },

  // Login View
  welcome: { en: 'Welcome to Embart', 'zh-CN': '欢迎使用 Embart', fr: 'Bienvenue sur Embart' },
  host: { en: 'Host / IP', 'zh-CN': '主机 / IP', fr: 'Hôte / IP' },
  port: { en: 'Port', 'zh-CN': '端口', fr: 'Port' },
  path: { en: 'URL Path', 'zh-CN': 'URL 路径', fr: 'Chemin URL' },
  username: { en: 'Username', 'zh-CN': '用户名', fr: 'Nom d\'utilisateur' },
  password: { en: 'Password', 'zh-CN': '密码', fr: 'Mot de passe' },
  serverName: { en: 'Server Name', 'zh-CN': '服务器名称', fr: 'Nom du serveur' },
  login: { en: 'Sign In', 'zh-CN': '登录', fr: 'Connexion' },
  protocol: { en: 'Protocol', 'zh-CN': '协议', fr: 'Protocole' },
  buildStable: { en: 'Build-Stable', 'zh-CN': '稳定版', fr: 'Version Stable' },
  embyConnectEnabled: { en: 'Emby Connect Support Enabled', 'zh-CN': 'Emby Connect 支持已启用', fr: 'Support Emby Connect activé' },

  // Sidebar & Server Switcher
  noServer: { en: 'No Server', 'zh-CN': '未连接服务器', fr: 'Aucun serveur' },
  connected: { en: 'Connected', 'zh-CN': '已连接', fr: 'Connecté' },
  switchServer: { en: 'Switch Server', 'zh-CN': '切换服务器', fr: 'Changer de serveur' },
  addServer: { en: 'Add Server', 'zh-CN': '添加服务器', fr: 'Ajouter un serveur' },

  // Library View
  continueWatching: { en: 'Continue Watching', 'zh-CN': '继续观看', fr: 'Continuer la lecture' },
  movies: { en: 'Movies', 'zh-CN': '电影', fr: 'Films' },
  series: { en: 'TV Shows', 'zh-CN': '剧集', fr: 'Séries' },

  // Detail View
  play: { en: 'Play', 'zh-CN': '播放', fr: 'Lire' },
  favorite: { en: 'Favorite', 'zh-CN': '收藏', fr: 'Favori' },
  markWatched: { en: 'Mark Watched', 'zh-CN': '标记已看', fr: 'Marquer comme vu' },
  episodes: { en: 'Episodes', 'zh-CN': '剧集列表', fr: 'Épisodes' },
  seasons: { en: 'Season', 'zh-CN': '季', fr: 'Saison' },
  mins: { en: 'mins', 'zh-CN': '分钟', fr: 'mins' },
  genreAction: { en: 'Action', 'zh-CN': '动作', fr: 'Action' },
  genreDrama: { en: 'Drama', 'zh-CN': '剧情', fr: 'Drame' },
  genreAdventure: { en: 'Adventure', 'zh-CN': '冒险', fr: 'Aventure' },
  genreSciFi: { en: 'Sci-Fi', 'zh-CN': '科幻', fr: 'Science-fiction' },
  experienceJourney: { en: 'Experience the journey that redefined a generation.', 'zh-CN': '体验重新定义了一代人的旅程。', fr: 'Vivez le voyage qui a redéfini une génération.' },

  // Player Overlay
  stats: { en: 'Stats for Nerds', 'zh-CN': '详细信息', fr: 'Statistiques' },
  cast: { en: 'Cast', 'zh-CN': '投屏', fr: 'Diffuser' },
  quality: { en: 'Quality', 'zh-CN': '画质', fr: 'Qualité' },
  style: { en: 'Style', 'zh-CN': '样式', fr: 'Style' },
  chapters: { en: 'Chapters', 'zh-CN': '章节', fr: 'Chapitres' },
  original: { en: 'Original', 'zh-CN': '原始画质', fr: 'Original' },
  audio: { en: 'Audio', 'zh-CN': '音轨', fr: 'Audio' },
  subtitles: { en: 'Subtitles', 'zh-CN': '字幕', fr: 'Sous-titres' },
  transcodeReason: { en: 'Transcode Reason', 'zh-CN': '转码原因', fr: 'Raison du transcodage' },
  castTo: { en: 'Cast To', 'zh-CN': '投送到', fr: 'Diffuser vers' },

  // Global Search
  searching: { en: 'Searching Servers...', 'zh-CN': '正在搜索服务器...', fr: 'Recherche...' },
  noResults: { en: 'No matching items found', 'zh-CN': '未找到匹配项', fr: 'Aucun résultat' },
  resultsFrom: { en: 'Results from', 'zh-CN': '搜索结果来自', fr: 'Résultats de' },

  // Server Manager
  servers: { en: 'Servers', 'zh-CN': '服务器管理', fr: 'Serveurs' },
  manageConnections: { en: 'Manage your Emby connections', 'zh-CN': '管理您的 Emby 服务器连接', fr: 'Gérer vos serveurs Emby' },
  active: { en: 'Active', 'zh-CN': '当前活动', fr: 'Actif' },
  editServer: { en: 'Edit Server', 'zh-CN': '编辑服务器', fr: 'Modifier le serveur' },
  cancel: { en: 'Cancel', 'zh-CN': '取消', fr: 'Annuler' },
  save: { en: 'Save Config', 'zh-CN': '保存配置', fr: 'Enregistrer' },
  confirmDelete: { en: 'Are you sure you want to delete this server?', 'zh-CN': '确定要删除此服务器吗？', fr: 'Voulez-vous vraiment supprimer ce serveur ?' },
  online: { en: 'Online', 'zh-CN': '在线', fr: 'En ligne' },
  connect: { en: 'Connect', 'zh-CN': '连接', fr: 'Connecter' },

  // Settings
  general: { en: 'General', 'zh-CN': '常规', fr: 'Général' },
  playback: { en: 'Playback', 'zh-CN': '播放', fr: 'Lecture' },
  network: { en: 'Network', 'zh-CN': '网络', fr: 'Réseau' },
  desktop: { en: 'Desktop', 'zh-CN': '桌面', fr: 'Bureau' },
  appLanguage: { en: 'Language', 'zh-CN': '语言', fr: 'Langue' },
  hwAccel: { en: 'Hardware Acceleration', 'zh-CN': '硬件加速', fr: 'Accélération matérielle' },
  themeMode: { en: 'Interface Theme', 'zh-CN': '主题模式', fr: 'Thème de l\'interface' },
  visualStyle: { en: 'Visual style of the application', 'zh-CN': '应用程序的视觉风格', fr: 'Style visuel de l\'application' },
  gpuUsage: { en: 'Utilize GPU for high-bitrate decoding', 'zh-CN': '使用 GPU 进行高比特率解码', fr: 'Utiliser le GPU pour le décodage à haut débit' },
  hdrPassthrough: { en: 'HDR Passthrough', 'zh-CN': 'HDR 串流', fr: 'Pass-through HDR' },
  nativeHDR: { en: 'Native HDR metadata output to display', 'zh-CN': '原生 HDR 元数据输出到显示器', fr: 'Sortie des métadonnées HDR natives vers l\'écran' },
  audioEngine: { en: 'Audio Engine', 'zh-CN': '音频引擎', fr: 'Moteur audio' },
  wasapi: { en: 'WASAPI Exclusive mode', 'zh-CN': 'WASAPI 独占模式', fr: 'Mode exclusif WASAPI' },
  bitstreamEnabled: { en: 'Bitstream Enabled', 'zh-CN': '源码输出已启用', fr: 'Bitstream activé' },
  cloudSync: { en: 'WebDAV Sync', 'zh-CN': 'WebDAV 同步', fr: 'Synchronisation WebDAV' },
  cloudDesc: { en: 'Decentralized playback backup', 'zh-CN': '去中心化播放备份', fr: 'Sauvegarde de lecture décentralisée' },
  cloudConfig: { en: 'Configure Cloud', 'zh-CN': '配置云端', fr: 'Configurer le cloud' },
  maxBitrate: { en: 'Max Streaming Bitrate', 'zh-CN': '最大串流码率', fr: 'Débit de streaming max' },
  bandwidthLimit: { en: 'Bandwidth allocation limit', 'zh-CN': '带宽分配限制', fr: 'Limite d\'allocation de bande passante' },
  unlimited: { en: 'UNLIMITED', 'zh-CN': '无限制', fr: 'ILLIMITÉ' },
  startupBehavior: { en: 'Startup Behavior', 'zh-CN': '启动行为', fr: 'Comportement au démarrage' },
  launchOnLogin: { en: 'Launch Embart on Windows sign-in', 'zh-CN': '在 Windows 登录时启动 Embart', fr: 'Lancer Embart à la connexion Windows' },
  discordPresence: { en: 'Discord Rich Presence', 'zh-CN': 'Discord 状态显示', fr: 'Discord Rich Presence' },
  discordDesc: { en: 'Show active media on profile', 'zh-CN': '在个人资料上显示正在播放的媒体', fr: 'Afficher les médias actifs sur le profil' },
  externalController: { en: 'External Controller', 'zh-CN': '外部控制器', fr: 'Contrôleur externe' },
  controllerDesc: { en: 'Enable Gamepad & Remote Support', 'zh-CN': '启用游戏手柄和遥控器支持', fr: 'Activer la manette et la télécommande' },

  // Dashboard
  activeSessions: { en: 'Active Sessions', 'zh-CN': '活动会话', fr: 'Sessions actives' },
  cpuUsage: { en: 'CPU Usage', 'zh-CN': 'CPU 使用率', fr: 'Utilisation du processeur' },
  memory: { en: 'Memory', 'zh-CN': '内存', fr: 'Mémoire' },
  storageFree: { en: 'Storage Free', 'zh-CN': '剩余存储', fr: 'Espace disque libre' },
  realtimeMonitoring: { en: 'Real-time Server Monitoring', 'zh-CN': '实时服务器监控', fr: 'Surveillance du serveur en temps réel' },
  libraryScan: { en: 'Scan Library', 'zh-CN': '扫描媒体库', fr: 'Scanner la bibliothèque' },
  scanning: { en: 'Scanning...', 'zh-CN': '正在扫描...', fr: 'Analyse...' },
  scanCompleted: { en: 'Library Scan Completed Successfully.', 'zh-CN': '媒体库扫描成功完成。', fr: 'Analyse de la bibliothèque terminée avec succès.' },
  activeTranscodes: { en: 'Active Transcodes', 'zh-CN': '活动转码', fr: 'Transcodages actifs' },
  libraryStatus: { en: 'Library Status', 'zh-CN': '媒体库状态', fr: 'État de la bibliothèque' },
  moviesCount: { en: 'Movies', 'zh-CN': '电影', fr: 'Films' },
  seriesCount: { en: 'Series', 'zh-CN': '剧集', fr: 'Séries' },
  episodesCount: { en: 'Episodes', 'zh-CN': '分集', fr: 'Épisodes' },
  tracksCount: { en: 'Tracks', 'zh-CN': '音轨', fr: 'Pistes' },

  // Live TV
  epg: { en: 'Guide', 'zh-CN': '节目单', fr: 'Guide' },
  channels: { en: 'Channels', 'zh-CN': '频道', fr: 'Chaînes' },
  liveNow: { en: 'LIVE NOW', 'zh-CN': '正在直播', fr: 'EN DIRECT' },
  broadcastDesc: { en: 'Experience the latest broadcast and updates from our network.', 'zh-CN': '体验来自我们网络的最新广播和更新。', fr: 'Vivez les dernières diffusions et mises à jour de notre réseau.' },

  // Music
  hiResAudioActive: { en: 'Hi-Res Audio Engine Active', 'zh-CN': '高解析度音频引擎已激活', fr: 'Moteur audio Hi-Res activé' },
  playlists: { en: 'Playlists', 'zh-CN': '播放列表', fr: 'Listes de lecture' },
  albums: { en: 'Albums', 'zh-CN': '专辑', fr: 'Albums' },
  artists: { en: 'Artists', 'zh-CN': '艺人', fr: 'Artistes' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('app_language') as Language) || 'zh-CN';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key: string) => {
    const translation = translations[key]?.[language];
    if (!translation) {
      console.warn(`Translation key missing: ${key}`);
      return translations[key]?.['en'] || key;
    }
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useTranslation must be used within LanguageProvider');
  return context;
};
