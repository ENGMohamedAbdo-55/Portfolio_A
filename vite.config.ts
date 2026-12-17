import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif']);

interface ScannedAsset {
  name: string;
  url: string;
  subfolder?: string;
}

function scanDirectoryImages(baseDir: string, currentDir: string, urlPrefix: string): ScannedAsset[] {
  if (!fs.existsSync(currentDir)) return [];
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const results: ScannedAsset[] = [];

  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...scanDirectoryImages(baseDir, fullPath, `${urlPrefix}/${encodeURIComponent(entry.name)}`));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        const relSub = path.relative(baseDir, currentDir);
        results.push({
          name: entry.name,
          url: `${urlPrefix}/${encodeURIComponent(entry.name)}`,
          subfolder: relSub && relSub !== '.' ? relSub.replace(/\\/g, '/') : undefined,
        });
      }
    }
  }

  return results.sort((a, b) => {
    const aCover = a.name.toLowerCase().includes('cover') ? 0 : 1;
    const bCover = b.name.toLowerCase().includes('cover') ? 0 : 1;
    if (aCover !== bCover) return aCover - bCover;
    return a.name.localeCompare(b.name);
  });
}

function publicImagesScannerPlugin(): Plugin {
  const virtualModuleId = 'virtual:public-assets';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  const getAssetsPayload = (rootDir: string) => {
    const imagesRoot = path.resolve(rootDir, 'public', 'images');
    const folders: Record<string, ScannedAsset[]> = {};

    if (fs.existsSync(imagesRoot)) {
      const entries = fs.readdirSync(imagesRoot, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const folderDir = path.join(imagesRoot, entry.name);
          folders[entry.name] = scanDirectoryImages(
            folderDir,
            folderDir,
            `/images/${encodeURIComponent(entry.name)}`
          );
        }
      }
    }

    const resourcesRoot = path.resolve(rootDir, 'public', 'resources');
    const resourceFiles = scanDirectoryImages(resourcesRoot, resourcesRoot, '/resources');

    return `export const publicImageFolders = ${JSON.stringify(folders, null, 2)};\nexport const publicResourceFiles = ${JSON.stringify(resourceFiles, null, 2)};`;
  };

  let projectRoot = process.cwd();

  return {
    name: 'public-images-scanner',
    configResolved(config) {
      projectRoot = config.root;
    },
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        return getAssetsPayload(projectRoot);
      }
    },
    configureServer(server) {
      const imagesRoot = path.resolve(projectRoot, 'public', 'images');
      const resourcesRoot = path.resolve(projectRoot, 'public', 'resources');
      server.watcher.add(imagesRoot);
      server.watcher.add(resourcesRoot);
      const reloadVirtual = () => {
        const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
      };
      server.watcher.on('add', reloadVirtual);
      server.watcher.on('unlink', reloadVirtual);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), publicImagesScannerPlugin()],
});
