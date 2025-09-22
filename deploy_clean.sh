#!/bin/bash
# 🚀 Skrip deploy HTC Website paling bersih & aman

echo "🧹 1. Bersihin project lama..."
rm -rf node_modules .next package-lock.json

echo "📦 2. Install dependency..."
npm install

echo "⚙️ 3. Pastikan script di package.json ada: dev, build, start"
# Auto inject kalau belum ada
if ! grep -q "\"dev\"" package.json; then
  jq '.scripts = {
    dev: "next dev",
    build: "next build",
    start: "next start"
  }' package.json > tmp.json && mv tmp.json package.json
  echo "✅ Script ditambah ke package.json"
fi

echo "🧪 4. Test lokal sebentar..."
npm run build || { echo "❌ Build gagal bos, cek error di atas!"; exit 1; }

echo "🚀 5. Deploy ke Vercel..."
if ! command -v vercel &> /dev/null; then
  echo "⚠️  Vercel CLI belum ada, install dulu: npm i -g vercel"
  exit 1
fi

vercel --prod

echo "✅ Deploy sukses bos! Web udah resmi di Vercel 🎉"
