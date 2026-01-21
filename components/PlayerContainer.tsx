
import React, { useRef, useEffect } from 'react';

/**
 * PlayerContainer component
 * This component acts as a placeholder for the native MPV window.
 * It uses a ResizeObserver to detect its own bounds and communicates them
 * to the Electron Main process via IPC so the main process can sync the 
 * position and size of the native HWND child window.
 */
const PlayerContainer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // In a real Electron environment, we would use window.electron.ipcRenderer
    const reportBounds = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const bounds = {
        x: Math.round(rect.x),
        y: Math.round(rect.y),
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      };
      
      console.log('Reporting bounds to Main process:', bounds);
      // IPC example:
      // window.electron.ipcRenderer.send('sync-player-bounds', bounds);
    };

    const resizeObserver = new ResizeObserver(() => {
      reportBounds();
    });

    resizeObserver.observe(containerRef.current);
    reportBounds();

    return () => {
      resizeObserver.disconnect();
      // Inform Main process to hide/destroy the native window
      // window.electron.ipcRenderer.send('hide-player');
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full bg-black flex items-center justify-center relative overflow-hidden"
    >
      {/* 
          This text is usually invisible when MPV is rendering on top.
          It acts as a fallback or loading indicator.
      */}
      <div className="text-gray-800 font-bold text-4xl italic animate-pulse">
        NATIVE MPV RENDERING...
      </div>
    </div>
  );
};

export default PlayerContainer;
