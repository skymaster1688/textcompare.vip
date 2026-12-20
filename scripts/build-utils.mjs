import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const command = args[0];

function ensureDir(dirPath) {
  const resolved = path.resolve(dirPath);
  if (!fs.existsSync(resolved)) {
    fs.mkdirSync(resolved, { recursive: true });
    console.log(`✓ Created directory: ${resolved}`);
  }
}

function copyFile(src, dest) {
  const srcPath = path.resolve(src);
  const destPath = path.resolve(dest);
  ensureDir(path.dirname(destPath));
  fs.copyFileSync(srcPath, destPath);
  console.log(`✓ Copied: ${src} -> ${dest}`);
}

function removeDir(dirPath) {
  const resolved = path.resolve(dirPath);
  if (fs.existsSync(resolved)) {
    fs.rmSync(resolved, { recursive: true, force: true });
    console.log(`✓ Removed: ${dirPath}`);
  }
}

switch (command) {
  case 'copy-offline': {
    ensureDir('public');
    copyFile('dist-singlefile/index.html', 'public/TextCompare-Offline.html');
    break;
  }
  case 'clean': {
    removeDir('dist');
    removeDir('dist-singlefile');
    const serverJs = path.resolve('server.js');
    if (fs.existsSync(serverJs)) {
      fs.rmSync(serverJs, { force: true });
      console.log('✓ Removed: server.js');
    }
    break;
  }
  default:
    console.error('Unknown command. Use: copy-offline | clean');
    process.exit(1);
}