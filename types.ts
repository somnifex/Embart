
export type Language = 'en' | 'zh-CN' | 'fr';

export interface ServerConfig {
  id: string;
  name: string;
  protocol: 'http' | 'https';
  host: string;
  port: string;
  path: string;
  username: string;
  password?: string;
  apiKey?: string;
  userId: string;
  url: string;
  deviceId: string;
  deviceName: string;
}

export interface LiveChannel {
  id: string;
  name: string;
  number: string;
  logo: string;
  currentProgram?: string;
  programProgress?: number;
}

export interface MusicAlbum {
  id: string;
  name: string;
  artist: string;
  coverUrl: string;
  year: number;
}

export interface CastDevice {
  id: string;
  name: string;
  type: 'Emby' | 'DLNA' | 'Chromecast';
  status: 'Idle' | 'Playing';
}

export interface MediaItem {
  id: string;
  serverId?: string;
  serverName?: string;
  name: string;
  type: 'Movie' | 'Series' | 'Episode' | 'Channel' | 'MusicAlbum' | 'Photo';
  posterUrl: string;
  backdropUrl?: string;
  overview?: string;
  year?: number;
  runtime?: number;
  rating?: string;
  genres?: string[];
  playbackPositionTicks?: number;
  totalTicks?: number;
  isFavorite?: boolean;
  isPlayed?: boolean;
  unwatchedCount?: number;
  resolution?: '4K' | '1080p' | '720p';
  isHDR?: boolean;
  videoCodec?: string;
  audioCodec?: string;
}

// Added Episode interface to fix Error in file components/DetailView.tsx on line 3
export interface Episode {
  id: string;
  name: string;
  index: number;
  overview: string;
  runtime: number;
}

// Added PlaybackQuality interface to fix Error in file components/PlayerOverlay.tsx on line 3
export interface PlaybackQuality {
  id: string;
  name: string;
  bitrate: number;
  isDirect: boolean;
}

// Added SubtitleStyle interface to fix Error in file components/PlayerOverlay.tsx on line 3
export interface SubtitleStyle {
  id: string;
  name: string;
  font: string;
  size: number;
  color: string;
}

// Added Chapter interface to fix Error in file components/PlayerOverlay.tsx on line 3
export interface Chapter {
  id: string;
  name: string;
  startTicks: number;
}

export enum ViewType {
  Login = 'login',
  Servers = 'servers',
  Library = 'library',
  LiveTV = 'livetv',
  Music = 'music',
  Detail = 'detail',
  Player = 'player',
  Settings = 'settings',
  Search = 'search',
  Dashboard = 'dashboard'
}
