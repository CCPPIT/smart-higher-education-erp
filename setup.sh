#!/bin/bash

# 🚀 Quick Setup Script for Smart Higher Education ERP
# This script will set up the entire system automatically

echo "🎉 Welcome to Smart Higher Education ERP Setup!"
echo "=============================================="

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOL
# Database Configuration
DATABASE_URL="postgresql://postgres:password@localhost:5432/smart_higher_education_erp?schema=public"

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
echo "🔧 Installing dependencies..."
npm install

echo ""
echo "🗄️ Setting up database..."
npm run db:generate
npm run db:push

echo ""
echo "🌱 Seeding database with sample data..."
npm run db:seed

echo ""
echo "🤖 Setting up revolutionary features..."
npm run revolutionary:seed

echo ""
echo "🚀 Starting the system..."
echo "📱 Application will be available at: http://localhost:3000"
echo "🔗 tRPC API will be available at: http://localhost:3000/api/trpc"
echo "⚡ Prisma Studio will be available at: http://localhost:5555"
echo ""
echo "💡 Default users:"
echo "   - Minister: minister@education.gov"
echo "   - Deputy: deputy@education.gov"
echo "   - Director: director@education.gov"
echo ""
echo "🎯 Starting development server..."

npm run dev
