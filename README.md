# Embart - High-Performance Emby Client

Embart is a professional-grade Emby desktop client for Windows, built with **Electron**, **React**, and **libmpv**. 

Unlike standard web-based players, Embart uses a **Native Window Embedding** architecture. The video is rendered directly by `libmpv` into a native `HWND` child window, ensuring maximum performance, full codec support (including PGS/ASS/4K HDR), and native hardware acceleration.

## 🚀 Key Features

- **Native MPV Integration**: High-performance rendering via `libmpv` C API.
- **Hardware Acceleration**: Support for D3D11VA and DXVA2.
- **Multi-Server Management**: Seamlessly switch between different Emby instances.
- **Playback Session Reporting**: Full sync with Emby server (Resume playback, watch status).
- **Advanced Subtitles**: Full support for styled ASS/SSA and image-based PGS subtitles.
- **Cloud Sync**: WebDAV-based decentralized backup for playback positions.
- **i18n Support**: Full localization for English, Chinese (Simplified), and French.

## 🛠 Tech Stack

- **Shell**: Electron (Main Process handles Native HWND and MPV control).
- **UI**: React 19 + Tailwind CSS + Lucide Icons.
- **Native Bridge**: Node-API (C++ Addon) to interface with `libmpv`.
- **Media**: `libmpv` (shared library) + FFmpeg.

## 🔨 Development & Build Guide

### 1. Prerequisites
- **Node.js**: v18+
- **Build Tools**: Visual Studio (C++ Desktop Development) for compiling the native addon.
- **7-Zip**: Installed and in your PATH (required for automated dependency extraction).

### 2. Automated Setup
We provide a script to automatically download the correct version of `libmpv` development files and DLLs.
```bash
node scripts/setup-deps.mjs
```
This will create a `vendor/mpv` directory with headers and libs, and copy `mpv-1.dll` to `bin/win32-x64/`.

### 3. Compile Native Addon
```bash
npm run build-native
# Internally: node-gyp rebuild --mpv_include_dir=vendor/mpv/include --mpv_lib_dir=vendor/mpv/lib
```

### 4. Run Development
```bash
npm run dev
```

## 🏗 Packaging (One-Click)

To build the final installer for Windows, simply run our orchestration script:
```bash
node scripts/package-win.mjs
```
This script handles:
1. Downloading required DLLs.
2. Compiling the C++ addon.
3. Building the React frontend.
4. Packaging into a Windows Installer (.exe) via Electron Builder.

## ⚠️ Important Implementation Notes

- **HWND Syncing**: The `PlayerContainer` component in the Renderer reports its screen coordinates to the Main process. The Main process then calls `SetWindowPos` on the child `HWND` where MPV is rendering.
- **DLL Pathing**: In the packaged app, `mpv-1.dll` is located in `resources/bin`. Our main process automatically adds this path to the process `PATH` so the addon can load libmpv.
- **Safe Hardware Decoding**: Default is `auto-safe`. Toggle this in Settings if stability issues occur on specific GPUs.

## 🌐 Localization
The application supports multi-language switching. Update `context/LanguageContext.tsx` to add more languages.

---
*Embart is an independent project and not affiliated with Emby LLC.*
