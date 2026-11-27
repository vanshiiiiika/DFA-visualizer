import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function collectProjectFiles(rootDir: string): Record<string, string> {
  const files: Record<string, string> = {};
  const rootFiles = [
    'package.json',
    'tsconfig.json',
    'vite.config.ts',
    'index.html',
    'README.md',
    '.gitignore',
    '.env.example',
  ];

  for (const rel of rootFiles) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      files[rel] = fs.readFileSync(full, 'utf-8');
    }
  }

  const walkDir = (relDir: string) => {
    const fullDir = path.join(rootDir, relDir);
    if (!fs.existsSync(fullDir)) return;
    for (const entry of fs.readdirSync(fullDir, {withFileTypes: true})) {
      const relPath = path.posix.join(relDir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'assets') {
          continue;
        }
        walkDir(relPath);
      } else if (entry.isFile()) {
        if (/\.(ts|tsx|css|json|md|html)$/i.test(entry.name)) {
          files[relPath] = fs.readFileSync(path.join(rootDir, relPath), 'utf-8');
        }
      }
    }
  };

  walkDir('src');
  walkDir('.vscode');
  return files;
}

function projectArchivePlugin(): Plugin {
  const virtualId = 'virtual:project-archive';
  const resolvedId = '\0' + virtualId;
  return {
    name: 'project-archive-plugin',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return undefined;
    },
    load(id) {
      if (id === resolvedId) {
        const archive = collectProjectFiles(__dirname);
        return `export const PROJECT_ARCHIVE = ${JSON.stringify(archive)};`;
      }
      return undefined;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      projectArchivePlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
