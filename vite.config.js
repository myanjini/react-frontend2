import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // server: {
  //   proxy: {
  //     '/api': {
  //       target: 'http://localhost:8000',
  //       rewrite: (path) => path.replace(/^\/api/, ''), // /api/books -> /books
  //     },
  //   },
  // },
  test: {
    environment: "jsdom", 
    setupFiles: "./src/test/setup.js", 
    include: ["src/**/*.test.{js,jsx}"]
  }
})
