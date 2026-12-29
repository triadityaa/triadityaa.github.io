import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    // Keep the browser support the site had under Vite 5 (its default target).
    // Vite 8 would otherwise raise the minimum to Chrome 111 / Safari 16.4.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    rolldownOptions: {
      output: {
        // Split heavy, rarely-changing libraries into their own chunk so the
        // browser can cache them across app deploys and parse them in parallel.
        codeSplitting: {
          groups: [
            // React gets its own chunk: @gsap/react needs it too, and leaving it
            // in the entry would make the gsap and entry chunks import each other.
            {
              name: 'react',
              test: /node_modules[\\/](?:react|react-dom|scheduler)[\\/]/,
              priority: 1,
            },
            { name: 'gsap', test: /node_modules[\\/](?:gsap|@gsap[\\/]react)[\\/]/ },
            { name: 'lenis', test: /node_modules[\\/]lenis[\\/]/ },
          ],
        },
      },
    },
  },
})
