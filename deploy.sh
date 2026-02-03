#!/bin/bash

# Deploy script for Will It Bottleneck?
# Builds the Next.js static export and prepares it for CyberPanel/OpenLiteSpeed

set -e

echo "🚀 Building Next.js static export..."
npm run build

echo "📦 Copying .htaccess to /out directory..."
cp .htaccess out/

echo "🗜️  Creating deployment archive..."
cd out
zip -r ../willitbottleneck-deploy.zip .
cd ..

echo "✅ Deployment package ready: willitbottleneck-deploy.zip"
echo "📤 Upload this file to your CyberPanel server and extract it to your website root."
