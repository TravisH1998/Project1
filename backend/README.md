# Backend API - AI-Powered SaaS Application

Modern, scalable backend API built with Node.js, Express, and PostgreSQL, featuring AI automation capabilities.

## Features

- 🔐 **JWT Authentication** - Secure user authentication with JSON Web Tokens
- 💳 **Stripe Integration** - Complete billing and subscription management
- 🤖 **AI Automation** - OpenAI-powered task processing (content generation, summarization, analysis)
- 📊 **PostgreSQL Database** - Robust data storage with connection pooling
- 🛡️ **Security Best Practices** - Helmet, CORS, rate limiting, input validation
- 📈 **Scalable Architecture** - Modular design with clear separation of concerns

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** PostgreSQL with pg driver
- **Authentication:** JWT (jsonwebtoken + bcryptjs)
- **Payment:** Stripe
- **AI:** OpenAI API
- **Security:** Helmet, CORS, express-rate-limit

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- Stripe account
- OpenAI API key

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Create PostgreSQL database:
```bash
createdb saas_app
```

4. Initialize database schema:
```bash
psql -d saas_app -f src/models/schema.sql
```

5. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## Environment Variables

See `.env.example` for all required environment variables:

- `PORT` - Server port (default: 5000)
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT signing
- `STRIPE_SECRET_KEY` - Stripe API secret key
- `OPENAI_API_KEY` - OpenAI API key
- `FRONTEND_URL` - Frontend URL for CORS

## API Documentation

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Subscription Management

- `GET /api/subscription/plans` - Get available pricing plans
- `GET /api/subscription` - Get current subscription
- `POST /api/subscription/checkout` - Create Stripe checkout session
- `POST /api/subscription/cancel` - Cancel subscription
- `POST /api/subscription/webhook` - Stripe webhook handler

### AI Tasks

- `POST /api/ai/tasks` - Create new AI task
- `GET /api/ai/tasks` - Get all user tasks
- `GET /api/ai/tasks/:id` - Get specific task
- `GET /api/ai/stats` - Get usage statistics

## Database Schema

The application uses the following main tables:

- **users** - User accounts and authentication
- **subscriptions** - Subscription and billing information
- **ai_tasks** - AI automation task history
- **usage_tracking** - API usage and rate limiting
- **api_keys** - API key management
- **payment_history** - Payment transaction records

## Security Features

1. **Authentication** - JWT-based authentication with secure password hashing
2. **Rate Limiting** - Prevents API abuse with configurable limits
3. **Input Validation** - Validates all user inputs
4. **SQL Injection Prevention** - Parameterized queries with pg
5. **CORS** - Configured for specific frontend origins
6. **Helmet** - Security headers middleware

## Architecture

```
backend/
├── src/
│   ├── config/         # Configuration files (DB, Stripe, OpenAI)
│   ├── models/         # Database models
│   ├── controllers/    # Request handlers
│   ├── routes/         # API route definitions
│   ├── middleware/     # Custom middleware
│   ├── services/       # Business logic
│   ├── utils/          # Helper functions
│   └── server.js       # Application entry point
├── .env.example        # Environment variables template
└── package.json        # Dependencies and scripts
```

## Development

### Code Style

- ES Modules (import/export)
- Async/await for asynchronous operations
- Comprehensive error handling
- Detailed JSDoc comments

### Testing

```bash
npm test
```

## Deployment

### Docker

A Docker configuration is available in the project root for containerized deployment.

### Environment Setup

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Enable SSL for PostgreSQL connection
4. Configure Stripe webhook endpoint
5. Set up proper CORS origins

## License

ISC
