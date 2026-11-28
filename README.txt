# Jairus Carl F. Esteban — Portfolio
# BSIT 3-4
# Live Portfolio Website Link -> https://jai-portfolio.xo.je/
Jairus Personal portfolio built with React + Vite.



----------------------------------------
HOW TO RUN LOCALLY (XAMPP)
----------------------------------------
1. npm install            (first time only)
2. npm run dev            -> live preview while editing
3. npm run build          -> builds dist/, open http://localhost/Portfolio/

----------------------------------------
HOW TO UPLOAD TO INFINITYFREE
----------------------------------------
1. npm run build:host     -> builds the site into the upload/ folder
2. Go to dash.infinityfree.com > Manage > File Manager > open htdocs/
3. Delete index2.html (first time only) and the old assets/ folder
4. Upload EVERYTHING inside upload/ into htdocs/ (don't forget .htaccess)
5. Open your site and press Ctrl+F5 to see the new version

Only changed photos? Just re-upload those files in images/.
Changed code or text? Re-upload index.html and the whole assets/ folder.

----------------------------------------
WHERE THINGS ARE
----------------------------------------
src/data.js       -> your info, projects, certificates, gallery
src/pages/        -> each page (Home, About, Projects, ...)
public/images/    -> photos (use .webp to keep the site small)
public/logo.svg   -> Zuqwise logo (navbar + back of the flipping home photo)
public/favicon.svg, favicon-32.png, favicon.ico, apple-touch-icon.png -> browser/phone icons
