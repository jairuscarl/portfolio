import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// .htaccess for the InfinityFree upload: serves real files, sends every other path to
// index.html so React Router can handle clean URLs like /about, and turns on caching/gzip.
const htaccess = `RewriteEngine On
RewriteBase /

RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]
RewriteRule ^ index.html [L]

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/png "access plus 1 week"
  ExpiresByType image/x-icon "access plus 1 week"
  ExpiresByType image/svg+xml "access plus 1 week"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
`

const emitHtaccess = {
  name: 'emit-htaccess',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: '.htaccess', source: htaccess })
  },
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // `npm run build:host` → upload/ folder for InfinityFree, site at the domain root.
  if (mode === 'infinityfree') {
    return { base: '/', plugins: [react(), emitHtaccess], build: { outDir: 'upload', emptyOutDir: true } }
  }

  // Default build is served by index.php at http://localhost/Portfolio/ (XAMPP).
  return {
    base: command === 'build' ? '/Portfolio/dist/' : '/',
    plugins: [react()],
  }
})
