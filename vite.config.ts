/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { resolve } from 'path'

/**
 * The Android app (`--mode app`) keeps the page clear of the status and
 * navigation bars: Capacitor pads the web view itself when the page does not
 * ask to draw under them.
 */
function appViewport(): Plugin {
  return {
    name: 'instagrid-app-viewport',
    transformIndexHtml: (html) => html.replace('viewport-fit=cover', 'viewport-fit=contain'),
  }
}

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    mode === 'app' ? appViewport() : null,
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
}))
