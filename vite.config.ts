import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

const isContentScript = process.env.BUILD_TARGET === 'content'

export default defineConfig(
  isContentScript
    ? {
        plugins: [react()],
        build: {
          outDir: 'dist',
          emptyOutDir: false,
          lib: {
            entry: resolve(__dirname, 'src/content/content.tsx'),
            name: 'AgentationContent',
            formats: ['iife'],
            fileName: () => 'content.js',
          },
          rollupOptions: {
            output: {
              extend: true,
            },
          },
        },
        define: {
          'process.env.NODE_ENV': JSON.stringify('production'),
        },
      }
    : {
        plugins: [react()],
        base: './',
        build: {
          outDir: 'dist',
          emptyOutDir: true,
          rollupOptions: {
            input: {
              popup: resolve(__dirname, 'src/popup/popup.html'),
            },
          },
        },
        publicDir: 'public',
      },
)
