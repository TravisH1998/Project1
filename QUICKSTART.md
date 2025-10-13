# Quick Start Guide

Get the AI-Powered SaaS application running in minutes!

## 🚀 Fastest Way: Using Docker

### Prerequisites
- Docker and Docker Compose installed
- Git installed

### Steps

1. **Clone the repository:**
```bash
git clone https://github.com/TravisH1998/Project1.git
cd Project1
```

2. **Create environment file:**
```bash
cp .env.example .env
# Edit .env with your API keys
```

3. **Start the application:**
```bash
docker-compose up -d
```

4. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Docs: http://localhost:5000/api

That's it! The database will be automatically initialized with the schema.

## 💻 Local Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Git

### Backend Setup

1. **Navigate to backend:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with your credentials:
# - DATABASE_URL: Your PostgreSQL connection string
# - JWT_SECRET: A secure random string
# - STRIPE_SECRET_KEY: Your Stripe secret key
# - OPENAI_API_KEY: Your OpenAI API key
```

4. **Set up database:**
```bash
createdb saas_app
psql -d saas_app -f src/models/schema.sql
```

5. **Start backend:**
```bash
npm run dev
```

Backend will be running at http://localhost:5000

### Frontend Setup

1. **Navigate to frontend:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env.local
# Edit .env.local:
# - NEXT_PUBLIC_API_URL: http://localhost:5000/api
# - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: Your Stripe publishable key
```

4. **Start frontend:**
```bash
npm run dev
```

Frontend will be running at http://localhost:3000

## 🔑 Getting API Keys

### OpenAI API Key
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy the key to your `.env` file

### Stripe API Keys
1. Go to https://stripe.com/
2. Sign up or log in
3. Navigate to Developers > API Keys
4. Copy both test keys:
   - Secret key → `STRIPE_SECRET_KEY`
   - Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
5. Set up a webhook endpoint:
   - URL: `http://localhost:5000/api/subscription/webhook`
   - Events: Select all `customer.*` and `invoice.*` events
   - Copy webhook secret → `STRIPE_WEBHOOK_SECRET`

## 🧪 Testing the Application

### 1. Register a New Account
- Go to http://localhost:3000/register
- Fill in your details
- Create account

### 2. Explore the Dashboard
- View your usage statistics
- Check subscription status

### 3. Create an AI Task
- Go to Dashboard > AI Tasks
- Select a task type (e.g., Content Generation)
- Enter a prompt
- Submit and wait for results

### 4. Try Different Plans
- Visit the Pricing page
- View available subscription tiers
- Test checkout flow (use Stripe test cards)

## 🎯 Test Stripe Payment

Use these test card numbers:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Any future expiry date and any 3-digit CVC

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed information
- Check [ARCHITECTURE.md](ARCHITECTURE.md) for system design
- See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute

## ❓ Common Issues

### Port Already in Use
If ports 3000 or 5000 are already in use:
```bash
# Kill processes on port 3000
lsof -ti:3000 | xargs kill -9

# Kill processes on port 5000
lsof -ti:5000 | xargs kill -9
```

### Database Connection Error
Make sure PostgreSQL is running:
```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql

# Check status
psql --version
```

### Module Not Found Errors
Clear caches and reinstall:
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json .next
npm install
```

## 🆘 Need Help?

- Check the full documentation in README.md
- Open an issue on GitHub
- Review the code comments for detailed explanations

## 🎉 Enjoy Building with AI!

Your modern SaaS application is now ready. Start building amazing features!
