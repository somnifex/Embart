import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
// Fix: Added explicit process import to resolve type issues with process.exit
import process from 'process';

/**
 * Embart Packaging Script
 * Orchestrates the full build process for Windows.
 */

function run(command) {
  console.log(`Executing: ${command}`);
  execSync(command, { stdio: 'inherit' });
}

async function packageApp() {
  console.log('--- Starting Production Build ---');

  // 1. Install deps if needed
  // run('npm install');

  // 2. Setup native dependencies
  run('node scripts/setup-deps.mjs');

  // 3. Build Renderer (React)
  // Assuming a standard vite/webpack build step
  // run('npm run build-renderer');

  // 4. Build Native Addon
  console.log('Compiling native C++ bridge...');
  run('npm run build-native');

  // 5. Run Electron Builder
  console.log('Packaging with Electron Builder...');
  // Ensure your electron-builder config handles extraResources for the 'bin' folder
  run('npx electron-builder build --win --publish never');

  console.log('\n--- Build Process Finished ---');
  console.log('Installer should be available in the "dist/" directory.');
}

packageApp().catch(err => {
  console.error('Build failed:', err);
  // Fix: Explicitly imported process ensures exit is correctly recognized
  process.exit(1);
});