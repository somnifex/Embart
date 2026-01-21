
import { ServerConfig, MediaItem } from '../types';

export class EmbyService {
  private config: ServerConfig;

  constructor(config: ServerConfig) {
    this.config = config;
  }

  async authenticate(): Promise<string> {
    console.log(`[Embart] Authenticating user ${this.config.username} on ${this.config.url}`);
    return "mock_access_token_" + Date.now();
  }

  async search(query: string): Promise<MediaItem[]> {
    console.log(`[Embart] Searching ${this.config.name} (${this.config.url}) for: ${query}`);
    return [
      {
        id: `search-${this.config.id}-1`,
        serverId: this.config.id,
        serverName: this.config.name,
        name: `${query} in ${this.config.name}`,
        type: 'Movie',
        posterUrl: `https://picsum.photos/seed/${this.config.id}-search/300/450`,
        year: 2024,
        rating: '8.5',
        overview: `A thrilling discovery found in the depths of ${this.config.name}.`
      }
    ];
  }

  async toggleFavorite(itemId: string, isFavorite: boolean) {
    console.log(`[Embart] Server ${this.config.name} -> Item ${itemId} favorite: ${isFavorite}`);
    // In real app: POST /Users/{UserId}/FavoriteItems/{Id}
    const localData = JSON.parse(localStorage.getItem('emby_local_state') || '{}');
    localData[itemId] = { ...localData[itemId], isFavorite };
    localStorage.setItem('emby_local_state', JSON.stringify(localData));
  }

  async markPlayed(itemId: string, isPlayed: boolean) {
    console.log(`[Embart] Server ${this.config.name} -> Item ${itemId} played: ${isPlayed}`);
    // In real app: POST /Users/{UserId}/PlayedItems/{Id}
    const localData = JSON.parse(localStorage.getItem('emby_local_state') || '{}');
    localData[itemId] = { ...localData[itemId], isPlayed };
    localStorage.setItem('emby_local_state', JSON.stringify(localData));
  }

  async startSession(item: MediaItem) {
    console.log(`[Embart] Starting playback session for item ${item.id} on ${this.config.url}`);
  }

  async reportProgress(item: MediaItem, ticks: number, isPaused: boolean = false) {
    console.log(`[Embart] Reporting progress for ${item.name}: ${ticks} ticks (Paused: ${isPaused})`);
  }

  async stopSession(item: MediaItem, ticks: number) {
    console.log(`[Embart] Stopping playback session for ${item.name} at ${ticks}`);
  }

  getStreamUrl(item: MediaItem, options: { transcode?: boolean, bitrate?: number }): string {
    const authParam = this.config.apiKey ? `api_key=${this.config.apiKey}` : `username=${this.config.username}`;
    if (options.transcode) {
      return `${this.config.url}/Videos/${item.id}/master.m3u8?${authParam}`;
    }
    return `${this.config.url}/Videos/${item.id}/stream?${authParam}&static=true`;
  }
}
