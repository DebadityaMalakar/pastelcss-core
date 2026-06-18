import { defineConfig } from 'vite'
import solid from 'vite-plugin-solid'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [solid()],
  resolve: {
    alias: {
      // Import compiled framework assets from the parent package's dist/
      '@dist': resolve(__dirname, '../dist'),
      // Convenience alias for doc content markdown files
      '@content': resolve(__dirname, 'content'),
    },
  },
  // Treat *.md files as raw strings so we can parse them at runtime
  assetsInclude: ['**/*.md'],
})
