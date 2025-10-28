@echo off
REM 🚀 Smart Higher Education ERP - Windows Setup Script
REM This script will set up the entire system on Windows

echo 🎉 Welcome to Smart Higher Education ERP Setup for Windows!
echo ===============================================================

REM Check if .env.local exists
if not exist ".env.local" (
    echo 📝 Creating .env.local file...
    (
        echo # Database Configuration
        echo DATABASE_URL="postgresql://postgres:password@localhost:5432/smart_higher_education_erp?schema=public"
        echo.
        echo # Next.js Configuration
        echo NEXTAUTH_URL="http://localhost:3000"
        echo NEXTAUTH_SECRET="your-nextauth-secret-key-here-%date:~-4,4%%time:~0,2%%time:~3,2%"
        echo.
        echo # tRPC Configuration
        echo TRPC_URL="http://localhost:3000/api/trpc"
        echo.
        echo # AI Services Configuration ^(Optional^)
        echo OPENAI_API_KEY=""
        echo ANTHROPIC_API_KEY=""
        echo.
        echo # Security Configuration
        echo JWT_SECRET="your-jwt-secret-key-here-%date:~-4,4%%time:~0,2%%time:~3,2%"
        echo ENCRYPTION_KEY="your-32-character-encryption-key-here"
        echo.
        echo # Development Configuration
        echo NODE_ENV="development"
        echo DEBUG="true"
    ) > .env.local
    echo ✅ Created .env.local file
) else (
    echo ✅ .env.local file already exists
)

echo.
echo 🔧 Installing dependencies...
call npm install

echo.
echo 🗄️ Setting up database...
call npm run db:generate
call npm run db:push

echo.
echo 🌱 Seeding database with sample data...
call npm run db:seed

echo.
echo 🤖 Setting up revolutionary features...
call npm run revolutionary:seed

echo.
echo 🚀 Starting the system...
echo 📱 Application will be available at: http://localhost:3000
echo 🔗 tRPC API will be available at: http://localhost:3000/api/trpc
echo ⚡ Prisma Studio will be available at: http://localhost:5555
echo.
echo 💡 Default users:
echo    - Minister: minister@education.gov
echo    - Deputy: deputy@education.gov
echo    - Director: director@education.gov
echo.
echo 🎯 Starting development server...

call npm run dev
