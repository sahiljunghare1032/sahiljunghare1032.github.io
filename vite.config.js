import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH is '/' for sahiljunghare1032.github.io. For a repository with
// another name, the GitHub workflow sets it to '/repository-name/'.
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react(), tailwindcss()] })
