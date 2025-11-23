import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Generates a bundle analysis report at `dist/report.html` after build
    visualizer({ filename: './dist/report.html', open: false }),
  ],
})
