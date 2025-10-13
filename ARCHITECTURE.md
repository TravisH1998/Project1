# System Architecture

## Overview

This document describes the architecture of the AI-Powered SaaS application, including system components, data flow, and key design decisions.

## System Components

### 1. Frontend (Next.js)

**Technology Stack:**
- Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Axios for API communication
- Lucide React for icons

**Key Features:**
- Server-side rendering (SSR) and static site generation (SSG)
- Client-side navigation with Next.js routing
- Responsive design for mobile and desktop
- Protected routes with authentication checks

**Pages:**
- Landing page with feature highlights
- Authentication pages (login, register)
- Dashboard with usage statistics
- AI task management interface
- Subscription and billing management
- User settings

### 2. Backend API (Node.js + Express)

**Technology Stack:**
- Node.js 18+ with ES Modules
- Express.js for API routing
- PostgreSQL with pg driver
- JWT for authentication
- Bcrypt for password hashing

**Architecture Patterns:**
- MVC (Model-View-Controller) pattern
- Middleware-based request processing
- Dependency injection for services
- Repository pattern for data access

**Layers:**
```
Routes → Controllers → Services → Models → Database
         ↓
      Middleware (auth, validation, error handling)
```

### 3. Database (PostgreSQL)

**Schema Design:**
- Users: Authentication and profile data
- Subscriptions: Billing and plan information
- AI Tasks: Task history and results
- Usage Tracking: Rate limiting and analytics
- API Keys: Programmatic access management
- Payment History: Transaction records

**Optimizations:**
- Indexed columns for fast queries
- Connection pooling for performance
- Triggers for automatic timestamp updates
- Foreign keys for referential integrity

### 4. External Services

**Stripe:**
- Subscription management
- Payment processing
- Webhook handling for real-time updates

**OpenAI:**
- Content generation
- Text summarization
- Data analysis
- Code generation

## Data Flow

### Authentication Flow

```
Client → POST /api/auth/login
         ↓
      Validate credentials
         ↓
      Generate JWT token
         ↓
      Return token to client
         ↓
      Client stores token (localStorage)
         ↓
      Subsequent requests include token in Authorization header
```

### AI Task Processing Flow

```
Client → POST /api/ai/tasks
         ↓
      Authenticate user
         ↓
      Check subscription limits
         ↓
      Create task record (status: processing)
         ↓
      Process with OpenAI API (async)
         ↓
      Update task with results
         ↓
      Client polls for completion
```

### Subscription Management Flow

```
Client → POST /api/subscription/checkout
         ↓
      Create Stripe checkout session
         ↓
      Redirect to Stripe payment page
         ↓
      User completes payment
         ↓
      Stripe webhook → Update subscription in DB
         ↓
      User gains access to plan features
```

## Security Architecture

### Authentication & Authorization

1. **Password Security:**
   - Bcrypt hashing with salt rounds
   - Minimum password strength requirements
   - No plain text password storage

2. **Token Management:**
   - JWT with expiration
   - Secure secret key storage
   - Token validation on protected routes

3. **API Security:**
   - CORS configuration
   - Rate limiting per IP
   - Request validation
   - SQL injection prevention
   - XSS protection with Helmet

### Data Protection

- Environment variables for sensitive data
- Encrypted database connections in production
- HTTPS enforcement
- Input sanitization
- Output encoding

## Scalability Considerations

### Current Architecture

- Stateless API servers (horizontal scaling)
- Database connection pooling
- Efficient database queries with indexes
- Asynchronous task processing

### Future Improvements

1. **Caching Layer:**
   - Redis for session storage
   - API response caching
   - Query result caching

2. **Message Queue:**
   - RabbitMQ or AWS SQS for AI tasks
   - Background job processing
   - Retry mechanisms

3. **Load Balancing:**
   - Nginx or AWS ELB
   - Multiple API instances
   - Health checks

4. **CDN:**
   - Static asset delivery
   - Global edge locations
   - Reduced latency

5. **Microservices:**
   - Separate AI processing service
   - Payment service isolation
   - Independent scaling

## Deployment Architecture

### Docker Containers

```
┌─────────────────────────────────────────┐
│           Load Balancer                 │
└─────────────────┬───────────────────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
┌───────▼────────┐  ┌──────▼────────┐
│   Frontend     │  │    Backend    │
│   (Next.js)    │  │   (Express)   │
│   Port: 3000   │  │   Port: 5000  │
└────────────────┘  └───────┬───────┘
                            │
                    ┌───────▼────────┐
                    │   PostgreSQL   │
                    │   Port: 5432   │
                    └────────────────┘
```

### Environment Separation

- **Development:** Local setup with hot reload
- **Staging:** Docker containers with test data
- **Production:** Containerized with load balancing

## Monitoring & Logging

### Logging Strategy

- Request/response logging in development
- Error logging with stack traces
- Structured logs for production
- Log aggregation (future: ELK stack)

### Monitoring Metrics

- API response times
- Error rates
- Database query performance
- AI task completion rates
- User activity metrics

## API Design Principles

1. **RESTful Conventions:**
   - Resource-based URLs
   - HTTP methods (GET, POST, PUT, DELETE)
   - Status codes (200, 201, 400, 401, 500)

2. **Consistent Response Format:**
   ```json
   {
     "data": {},
     "error": "message",
     "status": 200
   }
   ```

3. **Versioning:**
   - URL versioning (/api/v1/)
   - Backward compatibility

4. **Documentation:**
   - OpenAPI/Swagger specs
   - Example requests/responses
   - Error code documentation

## Technology Decisions

### Why Next.js?
- Server-side rendering for SEO
- File-based routing
- API routes capability
- Strong TypeScript support
- Large ecosystem

### Why PostgreSQL?
- ACID compliance
- Complex queries support
- JSON support (JSONB)
- Strong community
- Proven scalability

### Why Express.js?
- Minimal and flexible
- Large middleware ecosystem
- Easy to learn
- Production-ready
- Well-documented

### Why Stripe?
- Industry-standard for payments
- Comprehensive API
- Built-in compliance
- Strong security
- Excellent documentation

### Why OpenAI?
- State-of-the-art AI models
- Simple API
- Good documentation
- Reliable service
- Flexible pricing

## Conclusion

This architecture provides a solid foundation for a scalable, secure, and maintainable SaaS application. The modular design allows for easy updates and feature additions while maintaining code quality and performance.
