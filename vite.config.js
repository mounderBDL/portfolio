import { defineConfig } from 'vite';
import { projectPages } from './scripts/vite-plugin-projects.mjs';

export default defineConfig({
  appType: 'mpa',            // real pages: /, /work/<slug>/
  plugins: [projectPages()],
});
