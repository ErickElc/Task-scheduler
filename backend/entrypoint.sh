#!/bin/sh

echo "🚀 Starting Task Scheduler Backend..."

# Wait for database to be ready
echo "⏳ Waiting for database..."
sleep 3

# Regenerate Prisma client (needed because volume mount may override)
echo "🔧 Generating Prisma client..."
npx prisma generate

# Create/sync database tables (db push is better for development)
echo "📦 Syncing database schema..."
npx prisma db push --skip-generate

# Run seed (will skip if data already exists)
echo "🌱 Seeding database..."
npx prisma db seed || echo "⚠️ Seed failed or already seeded"

# Start the application
echo "✅ Starting server..."
exec npm run dev
