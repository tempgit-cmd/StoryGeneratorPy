#!/bin/bash

# Simple Run Script for Random Story Generator
# Usage: ./run.sh [port]

set -e

PORT=${1:-3000}

echo "🚀 Starting Random Story Generator on port $PORT..."

# Update port if different from 3000
if [ "$PORT" != "3000" ]; then
    sed -i.bak "s/3000:5000/$PORT:5000/g" docker-compose.yml
fi

# Stop existing containers and start fresh
docker-compose down 2>/dev/null || true
docker-compose up -d --build

echo "⏳ Waiting for application to start..."
sleep 15

# Health check
if curl -f http://localhost:$PORT/health > /dev/null 2>&1; then
    echo "✅ Success! Random Story Generator is running at http://localhost:$PORT"
else
    echo "❌ Failed to start. Check logs with: docker-compose logs"
    exit 1
fi