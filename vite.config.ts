import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

// https://vite.dev/config/
// Compute a sensible base for GitHub Pages automatically.
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const isPages = Boolean(process.env.GITHUB_REPOSITORY)
const isUserOrOrgPages = repoName.toLowerCase().endsWith('.github.io')
const computedBase = process.env.VITE_BASE ?? (isPages ? (isUserOrOrgPages ? '/' : `/${repoName}/`) : '/')

export default defineConfig({
  base: computedBase,
  plugins: [react(), tailwind()],
})
