import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  build: {
    rolldownOptions: {
      input: {
        main: resolve(projectRoot, 'index.html'),
        acina: resolve(projectRoot, 'projects/acina/index.html'),
        jarvis: resolve(projectRoot, 'projects/jarvis/index.html'),
        carRental: resolve(projectRoot, 'projects/car-rental/index.html'),
      },
      output: {
        // Keep Three's two large modules in separate, lazy-loaded vendor chunks.
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /node_modules[\\/]three[\\/]build[\\/]three\.core\.js$/,
              priority: 2,
            },
            {
              name: 'three',
              test: /node_modules[\\/]three[\\/]/,
            },
          ],
        },
      },
    },
  },
  plugins: [react()],
})
