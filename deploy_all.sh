#!/bin/bash
set -e

echo "🚀 Starting ALL-IN-ONE deploy script..."

# 1. Bersihin sisa lama
echo "🧹 Cleaning old dependencies..."
rm -rf node_modules package-lock.json
npm install

# 2. Fix Tailwind + PostCSS
echo "🔧 Fixing Tailwind + PostCSS setup..."
npm install -D tailwindcss postcss autoprefixer @tailwindcss/postcss

cat > tailwind.config.js <<EOL
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
EOL

cat > postcss.config.js <<EOL
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
}
EOL

mkdir -p src/app
cat > src/app/globals.css <<EOL
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-black text-white;
}
EOL

# 3. Build
echo "⚒️ Running build..."
npm run build || { echo "❌ Build failed!"; exit 1; }

# 4. Git push (ke repo Netlify/GitHub kamu)
echo "📤 Pushing to GitHub..."
git add .
git commit -m "🚀 Auto deploy from deploy_all.sh"
git branch -M main
git push -u origin main

echo "✅ Done! Website siap di Netlify"
