# AI-Powered SaaS Application

A modern, full-stack SaaS web application with AI automation capabilities. Built with scalability, security, and developer experience in mind.

## 🚀 Features

- **AI Automation**: Content generation, text summarization, data analysis, and code generation powered by OpenAI
- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Subscription Management**: Full Stripe integration for billing and subscription tiers
- **Modern UI**: Clean, responsive dashboard built with Next.js, TypeScript, and Tailwind CSS
- **RESTful API**: Well-documented, modular backend with Express.js
- **PostgreSQL Database**: Robust data persistence with optimized queries and indexing
- **Docker Ready**: Complete containerization for easy deployment
- **Security First**: Rate limiting, input validation, CORS, helmet, and more

## 🏗️ Architecture

```
Project1/
├── backend/                 # Node.js + Express API
│   ├── src/
│   │   ├── config/         # Database, Stripe, OpenAI config
│   │   ├── models/         # Database models and schema
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth, validation, error handling
│   │   └── server.js       # Application entry point
│   └── package.json
│
├── frontend/               # Next.js + TypeScript + Tailwind
│   ├── app/               # App router pages
│   ├── components/        # React components
│   ├── lib/              # API client and utilities
│   └── types/            # TypeScript definitions
│
├── docker-compose.yml     # Multi-container Docker setup
└── README.md             # This file
```

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+ (ES Modules)
- **Framework**: Express.js 5.x
- **Database**: PostgreSQL 14+
- **Authentication**: JWT + bcryptjs
- **Payment**: Stripe API
- **AI**: OpenAI GPT-3.5
- **Security**: Helmet, CORS, express-rate-limit

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Lucide icons
- **State Management**: React hooks
- **HTTP Client**: Axios

## 📦 Installation

### Prerequisites

- Node.js 18 or higher
- PostgreSQL 14 or higher
- Stripe account (for payments)
- OpenAI API key (for AI features)

### Quick Start with Docker

1. Clone the repository:
```bash
git clone https://github.com/TravisH1998/Project1.git
cd Project1
```

2. Create environment files:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update the `.env` files with your credentials

4. Start with Docker:
```bash
docker-compose up -d
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your credentials
```

4. Create PostgreSQL database:
```bash
createdb saas_app
```

5. Initialize database schema:
```bash
psql -d saas_app -f src/models/schema.sql
```

6. Start the backend:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your API URL
```

4. Start the frontend:
```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

## 🔑 Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/saas_app
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
OPENAI_API_KEY=sk-your-openai-api-key
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Subscription Endpoints

- `GET /api/subscription/plans` - Get pricing plans
- `GET /api/subscription` - Get user subscription
- `POST /api/subscription/checkout` - Create Stripe checkout
- `POST /api/subscription/cancel` - Cancel subscription

### AI Task Endpoints

- `POST /api/ai/tasks` - Create AI task
- `GET /api/ai/tasks` - Get user tasks
- `GET /api/ai/tasks/:id` - Get specific task
- `GET /api/ai/stats` - Get usage statistics

## 🔒 Security Features

- JWT authentication with secure token management
- Password hashing with bcrypt
- Rate limiting to prevent abuse
- CORS configuration for API security
- Input validation and sanitization
- SQL injection prevention with parameterized queries
- XSS protection with helmet
- Environment-based configuration

## 💳 Subscription Plans

- **Free**: 10 AI tasks/month, 1,000 tokens/task
- **Starter ($29/mo)**: 100 tasks/month, 5,000 tokens/task
- **Professional ($99/mo)**: 1,000 tasks/month, 20,000 tokens/task
- **Enterprise ($299/mo)**: Unlimited tasks and tokens

## 🚀 Deployment

### Using Docker

```bash
docker-compose up -d
```

### Manual Deployment

1. Set `NODE_ENV=production` in both backend and frontend
2. Update database connection strings
3. Configure Stripe webhook endpoints
4. Set strong JWT secrets
5. Use HTTPS in production
6. Configure proper CORS origins

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 License

ISC

## 👨‍💻 Author

Travis

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!
