import { defineConfig } from 'vite';
import { apiLokal } from './scripts/api-lokal.mjs';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react(), apiLokal()], build: { rollupOptions: { input: ['index.html', 'admin.html'] } } });
