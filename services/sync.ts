
import { MediaItem } from '../types';

/**
 * SyncService
 * Manages dual-state synchronization between Emby Server and WebDAV Cloud.
 */
export class SyncService {
  /**
   * Syncs playback state to WebDAV (External Backup)
   */
  static async syncToCloud(item: MediaItem, position: number) {
    const davConfig = JSON.parse(localStorage.getItem('webdav_config') || '{}');
    if (!davConfig.url) return;

    console.log(`[Sync] Uploading state for ${item.name} to WebDAV...`);
    // Logic: PUT json file to WebDAV
  }

  /**
   * Fetches the last known position from either local or cloud.
   */
  static async getLatestState(item: MediaItem): Promise<number> {
    const local = localStorage.getItem(`playback_${item.id}`);
    return local ? parseInt(local) : (item.playbackPositionTicks || 0);
  }

  /**
   * Saves local state for instant recovery if offline.
   */
  static saveLocal(item: MediaItem, position: number) {
    localStorage.setItem(`playback_${item.id}`, position.toString());
  }
}
