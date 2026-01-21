#!/bin/bash

# Jenkins Deployment Script for Random Story Generator
# This script is designed to be run in Jenkins build steps

set -e

echo "Jenkins: Starting Random Story Generator deployment..."

# Stop and remove existing containers
echo "Stopping existing containers..."
docker-compose down --remove-orphans || true

# Clean up old images to save space
echo "Cleaning up old images..."
docker system prune -f || true

# Build and start the application
echo "🔨 Building and starting application..."
docker-compose up --build -d

# Wait for application to be ready
echo "Waiting for application to start..."
sleep 30

# Health check
echo "🔍 Performing health check..."
for i in {1..10}; do
    if curl -f http://localhost:3000/health > /dev/null 2>&1; then
        echo "SUCCESS: Application is running on port 3000"
        echo "Application URL: http://localhost:3000"
        echo "Health Check: http://localhost:3000/health"
        exit 0
    else
        echo "Attempt $i/10: Waiting for application..."
        sleep 10
    fi
done

echo "FAILED: Application did not start properly"
echo "Container logs:"
docker-compose logs --tail=50
exit 1