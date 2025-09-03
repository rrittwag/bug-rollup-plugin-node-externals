/// <reference types="vitest" />
import { resolve } from 'path'
import { defineConfig, PluginOption } from 'vite'
import react from '@vitejs/plugin-react'
import { nodeExternals } from 'rollup-plugin-node-externals'

// convert Rollup plugin to Vite-Plugin
const externals: PluginOption = { ...nodeExternals(), enforce: 'pre' }

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  resolve: {
    alias: [{ find: '@', replacement: '/src' }]
  },
  plugins: [
    mode === 'production' ? externals : null, // do not bundle dependencies in lib!
    react()
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
    },
    rollupOptions: {
      output: [
        {
          dir: 'dist/esm',
          entryFileNames: '[name].js',
          format: 'esm',
          exports: 'named',
          preserveModules: true
        },
        {
          dir: 'dist/cjs',
          entryFileNames: '[name].cjs',
          format: 'cjs',
          exports: 'named',
          preserveModules: true
        }
      ]
    },
    sourcemap: true
  },
  esbuild: {
    minifyIdentifiers: false
  }
}))
