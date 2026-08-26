// scripts/clean_audio.js
// Scans public/assets/audio/ and removes any .mp3 files not referenced in src/utils/audioMap.js

import fs from 'fs';
import path from 'path';

async function main() {
  const audioDir = './public/assets/audio';
  if (!fs.existsSync(audioDir)) {
    console.log("No audio directory found at ./public/assets/audio");
    return;
  }

  let audioMapModule;
  try {
    audioMapModule = await import('../src/utils/audioMap.js');
  } catch (e) {
    console.error("Could not import src/utils/audioMap.js:", e.message);
    return;
  }

  const validPaths = new Set(Object.values(audioMapModule.audioMap || {}));
  const validFiles = new Set([...validPaths].map(p => path.basename(p)));

  const diskFiles = fs.readdirSync(audioDir);
  let removed = 0;

  for (const file of diskFiles) {
    if (file.endsWith('.mp3') && !validFiles.has(file)) {
      fs.unlinkSync(path.join(audioDir, file));
      console.log(`🗑️ Removed orphaned audio: ${file}`);
      removed++;
    }
  }

  console.log(`\n🧹 Cleanup complete! Removed ${removed} orphaned audio files.\n`);
}

main().catch(console.error);
