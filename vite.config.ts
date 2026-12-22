import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { pictures } from './scripts/pictures'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss(), pictures()],
  resolve: {
    // "@" means the src folder
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: {
      output: {
        // React and the router get their own files, so visitors keep them after an update.
        manualChunks: isSsrBuild ? undefined : {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router'],
        },
      },
    },
  },
}))
