import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // OneDrive sometimes locks public assets (EBUSY) and crashes Vite's watcher.
  // Public files are served statically per-request, so they don't need watching.
  server: { watch: { ignored: ['**/public/**'] } },
})
