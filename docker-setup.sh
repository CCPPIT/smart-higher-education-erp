#!/bin/bash

# 🚀 Smart Higher Education ERP - Docker Setup Script
# This script will set up the entire system using Docker

echo "🐳 Setting up Smart Higher Education ERP with Docker..."
echo "======================================================"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

echo "✅ Docker is running"

# Check if docker-compose is available
if ! command -v docker-compose > /dev/null 2>&1; then
    echo "❌ docker-compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

echo "✅ Docker Compose is available"

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOL
# Database Configuration
DATABASE_URL="postgresql://postgres:password@postgres:5432/smart_higher_education_erp"

# Next.js Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-here-$(date +%s)"

# tRPC Configuration
TRPC_URL="http://localhost:3000/api/trpc"

# AI Services Configuration (Optional)
OPENAI_API_KEY=""
ANTHROPIC_API_KEY=""

# Security Configuration
JWT_SECRET="your-jwt-secret-key-here-$(date +%s)"
ENCRYPTION_KEY="your-32-character-encryption-key-here"

# Development Configuration
NODE_ENV="development"
DEBUG="true"
EOL
    echo "✅ Created .env.local file"
else
    echo "✅ .env.local file already exists"
fi

echo ""
echo "🚀 Starting Docker containers..."
docker-compose up -d

echo ""
echo "⏳ Waiting for PostgreSQL to be ready..."
sleep 10

echo ""
echo "🔧 Setting up database..."
docker-compose exec app npm run db:generate
docker-compose exec app npm run db:push

echo ""
echo "🌱 Seeding database with sample data..."
docker-compose exec app npm run db:seed

echo ""
echo "🤖 Setting up revolutionary features..."
docker-compose exec app npm run revolutionary:seed

echo ""
echo "🎉 Setup complete!"
echo "=================="
echo ""
echo "📱 Application will be available at: http://localhost:3000"
echo "🔗 tRPC API will be available at: http://localhost:3000/api/trpc"
echo "⚡ Prisma Studio will be available at: http://localhost:5555"
echo ""
echo "💡 Default users:"
echo "   - Minister: minister@education.gov"
echo "   - Deputy: deputy@education.gov"
echo "   - Director: director@education.gov"
echo ""
echo "🐳 Docker containers:"
echo "   - PostgreSQL: localhost:5432"
echo "   - Smart ERP App: localhost:3000"
echo "   - Prisma Studio: localhost:5555"
echo ""
echo "🔧 Useful commands:"
echo "   - docker-compose logs -f        # View logs"
echo "   - docker-compose down          # Stop containers"
echo "   - docker-compose restart       # Restart containers"
echo ""
echo "📚 For more information, check the README.md file"

echo ""
echo "🎯 The system is now ready to use!"
