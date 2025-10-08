// Create a SPA fallback so GitHub Pages serves index for unknown routes
const fs = require('fs')
const path = require('path')

const dist = path.resolve(__dirname, '..', 'dist')
const src = path.join(dist, 'index.html')
const dest = path.join(dist, '404.html')

try {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest)
    console.log('Created SPA fallback dist/404.html')
  } else {
    console.warn('postbuild: dist/index.html not found; skipping 404 copy')
  }
} catch (err) {
  console.warn('postbuild: could not create 404.html:', err.message)
}

