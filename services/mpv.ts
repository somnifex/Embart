
/**
 * MPV Bridge
 * 
 * This file defines the interface used to communicate with the 
 * C++ Node-API addon that wraps libmpv.
 */

export interface MPVCommand {
  type: 'load' | 'pause' | 'resume' | 'seek' | 'set-track' | 'set-volume' | 'set-hwdec';
  payload: any;
}

type PropertyCallback = (value: any) => void;

class MPVBridgeManager {
  private listeners: Map<string, Set<PropertyCallback>> = new Map();
  private simulatedTime = 0;
  private isPaused = false;
  private interval: number | null = null;

  constructor() {
    // Start a simulated playback ticker for this preview environment
    this.startTicker();
  }

  private startTicker() {
    this.interval = window.setInterval(() => {
      if (!this.isPaused) {
        this.simulatedTime += 1;
        this.notify('time-pos', this.simulatedTime);
      }
    }, 1000);
  }

  /**
   * Sends a command to the native libmpv instance in the Main process.
   */
  sendCommand(command: MPVCommand) {
    console.log('[MPV Bridge] Executing command:', command);
    
    // Simulate behavior for the web preview
    switch (command.type) {
      case 'pause':
        this.isPaused = true;
        this.notify('pause', true);
        break;
      case 'resume':
        this.isPaused = false;
        this.notify('pause', false);
        break;
      case 'seek':
        this.simulatedTime = command.payload;
        this.notify('time-pos', this.simulatedTime);
        break;
      case 'set-volume':
        this.notify('volume', command.payload);
        break;
    }

    // In a real Electron environment:
    // if (window.electron) window.electron.ipcRenderer.send('mpv-command', command);
  }

  /**
   * Listens for property changes from libmpv (e.g., time-pos, track-list).
   */
  onPropertyChange(property: string, callback: PropertyCallback) {
    if (!this.listeners.has(property)) {
      this.listeners.set(property, new Set());
    }
    this.listeners.get(property)!.add(callback);
    
    return () => {
      this.listeners.get(property)?.delete(callback);
    };
  }

  private notify(property: string, value: any) {
    this.listeners.get(property)?.forEach(cb => cb(value));
  }
}

export const MPVBridge = new MPVBridgeManager();
