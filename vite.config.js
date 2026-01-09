import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  assetsInclude: ['**/*.glb'],
  server: {
    host: true, // This exposes the project on your local network
    port: 5173, // Optional: You can force a specific port here
  },
})