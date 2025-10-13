#!/bin/bash

# AI-Powered SaaS Application Setup Script
echo "╔════════════════════════════════════════════════════╗"
echo "║  AI-Powered SaaS Application Setup                ║"
echo "╚════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js is not installed. Please install Node.js 18 or higher.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v) detected${NC}"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo -e "${YELLOW}⚠ PostgreSQL not detected. Make sure it's installed and running.${NC}"
else
    echo -e "${GREEN}✓ PostgreSQL detected${NC}"
fi

# Backend Setup
echo ""
echo "📦 Setting up backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file from example..."
    cp .env.example .env
    echo -e "${YELLOW}⚠ Please update backend/.env with your credentials${NC}"
fi

echo "Installing backend dependencies..."
npm install

echo -e "${GREEN}✓ Backend setup complete${NC}"

# Frontend Setup
echo ""
echo "📦 Setting up frontend..."
cd ../frontend

if [ ! -f .env.local ]; then
    echo "Creating .env.local file from example..."
    cp .env.example .env.local
    echo -e "${YELLOW}⚠ Please update frontend/.env.local with your API URL${NC}"
fi

echo "Installing frontend dependencies..."
npm install

echo -e "${GREEN}✓ Frontend setup complete${NC}"

# Database Setup
echo ""
echo "🗄️  Database setup..."
echo "Run the following commands to set up your database:"
echo ""
echo "  createdb saas_app"
echo "  psql -d saas_app -f backend/src/models/schema.sql"
echo ""

# Final Instructions
echo ""
echo "════════════════════════════════════════════════════"
echo "✨ Setup Complete!"
echo "════════════════════════════════════════════════════"
echo ""
echo "Next steps:"
echo ""
echo "1. Update environment files:"
echo "   - backend/.env (Database, Stripe, OpenAI credentials)"
echo "   - frontend/.env.local (API URL)"
echo ""
echo "2. Set up database:"
echo "   createdb saas_app"
echo "   psql -d saas_app -f backend/src/models/schema.sql"
echo ""
echo "3. Start the application:"
echo ""
echo "   Backend (in backend/ directory):"
echo "   npm run dev"
echo ""
echo "   Frontend (in frontend/ directory):"
echo "   npm run dev"
echo ""
echo "4. Or use Docker:"
echo "   docker-compose up -d"
echo ""
echo "Access the application at:"
echo "  - Frontend: http://localhost:3000"
echo "  - Backend API: http://localhost:5000"
echo ""
