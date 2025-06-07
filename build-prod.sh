#!/bin/bash

# Build the application
npm run build

# Ensure server/public directory exists
mkdir -p server/public

# Copy production files to correct location
cp -r dist/public/* server/public/

echo "Production build complete. Files copied to server/public/"