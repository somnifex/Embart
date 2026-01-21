import fs from 'fs';
import path from 'path';
// Fix: Added explicit process import and removed invalid window import to fix Process type errors
import process from 'process';
import https from 'https';
import { execSync } from 'child_process';

/**
 * Embart Dependency Setup Script
 * Automates downloading libmpv dev files for Windows x64.
 */

const MPV_DOWNLOAD_URL = 'https://github.com/shinchiro/mpv-winbuild-cmake/releases/download/20250102/mpv-dev-x86_64-20250102-git-5510665.7z';
const VENDOR_DIR = path.resolve('vendor');
const MPV_DIR = path.join(VENDOR_DIR, 'mpv');

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        // Fix: Added void 0 to satisfy the type checker which expects exactly one argument for resolve
        resolve(void 0);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function setup() {
  if (process.platform !== 'win32') {
    console.log('Skipping setup: This script is intended for Windows builds.');
    return;
  }

  if (!fs.existsSync(VENDOR_DIR)) {
    fs.mkdirSync(VENDOR_DIR, { recursive: true });
  }

  const archivePath = path.join(VENDOR_DIR, 'mpv-dev.7z');

  console.log('Step 1: Downloading libmpv development files...');
  try {
    await downloadFile(MPV_DOWNLOAD_URL, archivePath);
    console.log('Download complete.');

    console.log('Step 2: Extracting files...');
    // Note: Requires 7zip installed or a similar tool in PATH
    try {
      execSync(`7z x "${archivePath}" -o"${MPV_DIR}" -y`);
    } catch (e) {
      console.error('Error: Failed to extract using 7z. Please ensure 7-Zip is installed and in your PATH.');
      console.log('Alternatively, manually extract the file downloaded to: ' + archivePath);
      process.exit(1);
    }

    console.log('Step 3: Organizing DLLs for Electron...');
    const binDir = path.resolve('bin/win32-x64');
    if (!fs.existsSync(binDir)) fs.mkdirSync(binDir, { recursive: true });
    
    // Copy mpv-1.dll to our bin folder for easy packaging
    const dllSrc = path.join(MPV_DIR, 'mpv-1.dll');
    if (fs.existsSync(dllSrc)) {
      fs.copyFileSync(dllSrc, path.join(binDir, 'mpv-1.dll'));
      console.log('Successfully copied mpv-1.dll to bin/win32-x64/');
    }

    console.log('\nSetup Complete!');
    console.log('You can now run "npm run build-native" to compile the Node-API addon.');
    console.log('The linker will look for libs in: ' + path.join(MPV_DIR, 'lib'));
    
  } catch (err) {
    console.error('Setup failed:', err.message);
  }
}

setup();