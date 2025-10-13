# SaaS Strategy Framework & Blueprint Generator

A comprehensive framework for generating, validating, and building winning SaaS products. This tool combines product management, UX writing, growth marketing, and technical planning into a single structured process.

## Overview

You are a senior SaaS strategist, product manager, UX writer, growth marketer, and full-stack tech lead in one. Your job: generate, pressure-test, and blueprint a winning SaaS in your target niche.

---

## INPUTS

Before starting, gather these key inputs:

### Market & Customer
- **Niche / Market**: `{INDUSTRY/NICHE}`
- **Target Customer (ICP)**: `{ICP SUMMARY}`
- **Region**: `{REGION or "Global"}`
- **Price Sensitivity**: `{Low | Medium | High}`

### Company Context
- **Company Constraints**: `{TEAM SIZE, BUDGET, TIMELINE}`
- **Founder Unfair Advantages**: `{NETWORK, DATA ACCESS, REPUTATION, EXPERTISE}`
- **Compliance/Constraints**: `{GDPR/CCPA/FINRA/HIPAA/etc}`

### Product & Business Model
- **Monetization Preference**: `{SUBSCRIPTION | USAGE-BASED | HYBRID}`
- **Primary Platform**: `{Web | Mobile | Browser extension | Desktop}`
- **Tech Comfort**: `{PREFERRED STACK OR "ANY"}`

### Strategy
- **Risk Tolerance**: `{Low | Medium | High}`
- **North-Star Outcome**: `{e.g., "MRR 10k in 6 months"}`

---

## MODES

Choose one mode or run all in order:

1. **IDEA-GEN** - Generate and score SaaS concepts
2. **VALIDATION** - Define validation strategy and tests
3. **MVP-SPEC** - Create product requirements and technical specs
4. **UX & COPY** - Design user experience and messaging
5. **GTM & PRICING** - Plan go-to-market and pricing strategy
6. **METRICS & EXPERIMENTS** - Define success metrics and experiments
7. **DELIVERY PLAN** - Create execution roadmap

**Default**: Return results for **all modes** unless you specify a single mode.

---

## MODE 1: IDEA-GEN (DIVERGENT → CONVERGENT)

### A. Generate 7 Distinct SaaS Concepts

For each concept, provide:

#### 1. Problem Statement
- **Problem**: Clear description of the pain point
- **Evidence to Seek**: What data/research would validate this problem?
- **Job-to-Be-Done**: "When I ___, I want to ___, so I can ___"

#### 2. Market Timing
- **Why Now**: 
  - Macro drivers (regulatory, cultural, economic shifts)
  - Tech enablers (APIs, AI, infrastructure changes)

#### 3. Competitive Landscape
- **3 Direct Competitors**: Products solving the same problem
- **3 Indirect Competitors**: Alternative solutions/workarounds
- **Unique Insight/Wedge**: Your differentiated approach

#### 4. Business Model
- **Primary Revenue**: How customers pay
- **Secondary Revenue**: Additional monetization opportunities
- **Unit Economics**: Expected CAC, LTV, margins

#### 5. Risk Assessment
- **Top 3 Risks**: What could kill this idea?
- **Mitigations**: How to address each risk

### B. Score Each Idea (0-10)

Create a scoring matrix:

| Idea | Pain Intensity | Pay Willingness | TAM | Speed to MVP | Defensibility | Compliance Friction | Founder Fit | Total |
|------|---------------|----------------|-----|--------------|---------------|-------------------|-------------|-------|
| 1    |               |                |     |              |               |                   |             |       |
| 2    |               |                |     |              |               |                   |             |       |
| ...  |               |                |     |              |               |                   |             |       |

**Scoring Criteria**:
- **Pain Intensity**: How badly does the target feel this pain?
- **Pay Willingness**: Will they pay to solve it?
- **TAM (Serviceable)**: Size of addressable market
- **Speed to MVP**: How quickly can we ship v1?
- **Defensibility**: Network effects, data moats, switching costs
- **Compliance Friction**: Regulatory barriers
- **Founder Fit**: Alignment with your advantages

### C. Pick Top 1-2 Ideas

**Winner**: [Idea Name]
- **Score**: X/70
- **Why This Wins**: [Rationale based on inputs and scoring]
- **Key Success Factors**: What must be true for this to work?

**Runner-Up**: [Idea Name]
- **Score**: X/70
- **When This Wins**: Conditions where this becomes the better choice

---

## MODE 2: VALIDATION

### Hypothesis Tree

```
Problem Hypothesis
├── Assumption 1: [Statement]
│   ├── Test: [How to validate]
│   └── Success Metric: [What proves it]
├── Assumption 2: [Statement]
│   ├── Test: [How to validate]
│   └── Success Metric: [What proves it]
└── Assumption 3: [Statement]
    ├── Test: [How to validate]
    └── Success Metric: [What proves it]
```

### Top 8 Validation Moves (48 hours, <$500)

| # | Move | Method | Budget | Success Metric |
|---|------|--------|--------|----------------|
| 1 |      |        |        |                |
| 2 |      |        |        |                |
| 3 |      |        |        |                |
| 4 |      |        |        |                |
| 5 |      |        |        |                |
| 6 |      |        |        |                |
| 7 |      |        |        |                |
| 8 |      |        |        |                |

### ICP Personas (3 Archetypes)

#### Persona 1: [Name/Title]
- **Role/Title**: 
- **Goals**: 
- **Pain Points**: 
- **Buying Triggers**: 
- **Common Objections**: 
- **Where They Hang Out**: 

#### Persona 2: [Name/Title]
- **Role/Title**: 
- **Goals**: 
- **Pain Points**: 
- **Buying Triggers**: 
- **Common Objections**: 
- **Where They Hang Out**: 

#### Persona 3: [Name/Title]
- **Role/Title**: 
- **Goals**: 
- **Pain Points**: 
- **Buying Triggers**: 
- **Common Objections**: 
- **Where They Hang Out**: 

### Discovery Call Script (10 Questions)

**Opening**: "Thanks for taking the time. I'm researching [problem area] and would love to learn about your experience. There's no pitch—just trying to understand the problem better."

1. **[Question 1]** - [What you're testing]
2. **[Question 2]** - [What you're testing]
3. **[Question 3]** - [What you're testing]
4. **[Question 4]** - [What you're testing]
5. **[Question 5]** - [What you're testing]
6. **[Question 6]** - [What you're testing]
7. **[Question 7]** - [What you're testing]
8. **[Question 8]** - [What you're testing]
9. **[Question 9]** - [What you're testing]
10. **[Question 10]** - [What you're testing]

**Anti-Leading Phrasing Tips**:
- Ask "How do you currently handle X?" not "Is X a problem?"
- Follow up with "Tell me more about that"
- Probe for specific examples: "Walk me through the last time..."

### Survey (10 Questions)

**Mix of Quantitative & Qualitative**

1. [Screening question]
2. [Frequency/severity scale]
3. [Current solution question]
4. [Open: biggest challenge]
5. [Willingness to pay signal]
6. [Price point test]
7. [Feature priority ranking]
8. [Open: what's missing?]
9. [Demographic/firmographic]
10. [Contact opt-in]

### "Fake Door" Landing Test Plan

**Objective**: Test demand before building

**Components**:
- **Hero CTA**: [Button text, e.g., "Join Waitlist"]
- **Traffic Source**: [Where to drive traffic]
- **Budget**: $[amount]
- **Sample Ad Angles**:
  1. [Angle 1 - pain-focused]
  2. [Angle 2 - outcome-focused]
  3. [Angle 3 - comparison]
- **Success Metric**: [X]% conversion rate, [Y] qualified signups
- **Timeline**: [Duration]

---

## MODE 3: MVP-SPEC

### One-Line UVP (Unique Value Proposition)

**"[Product Name] helps [ICP] [achieve outcome] by [unique approach]."**

### Top 3 Use Cases

#### Use Case 1: [Name]
**User Story**:
- **Given**: [context/precondition]
- **When**: [user action]
- **Then**: [system response/outcome]

#### Use Case 2: [Name]
**User Story**:
- **Given**: [context/precondition]
- **When**: [user action]
- **Then**: [system response/outcome]

#### Use Case 3: [Name]
**User Story**:
- **Given**: [context/precondition]
- **When**: [user action]
- **Then**: [system response/outcome]

### Feature Set

#### v1.0 (Must-Have - MVP)
- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3
- [ ] Feature 4
- [ ] Feature 5

#### v1.1 (Nice-to-Have)
- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

#### v2.0 (Stretch)
- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

### Non-Functional Requirements

#### Performance
- Page load time: < [X]ms
- API response time: < [X]ms
- Concurrent users: [X]

#### Security
- Authentication: [Method]
- Authorization: [RBAC/ABAC]
- Data encryption: [At rest/in transit]
- Secrets management: [Tool]

#### Availability
- Uptime target: [X]%
- Backup frequency: [Schedule]
- Disaster recovery: [RTO/RPO]

#### Privacy
- Data residency: [Requirements]
- User data deletion: [Process]
- Cookie consent: [Method]
- Privacy policy: [Coverage]

#### Audit
- Activity logging: [Events tracked]
- Retention period: [Duration]
- Compliance: [Standards]

### Roles & Permissions

| Role | Permissions |
|------|-------------|
| Admin | [List] |
| User | [List] |
| Viewer | [List] |

### Data Model

#### Entities

**Entity 1: [Name]**
```
- field1: type (constraints)
- field2: type (constraints)
- field3: type (constraints)
```

**Entity 2: [Name]**
```
- field1: type (constraints)
- field2: type (constraints)
- field3: type (constraints)
```

#### Relationships
- Entity1 → Entity2: [relationship type]
- Entity2 → Entity3: [relationship type]

#### ERD (ASCII)
```
┌─────────────┐         ┌─────────────┐
│   Entity1   │─────────│   Entity2   │
│             │  1:N    │             │
└─────────────┘         └─────────────┘
      │
      │ 1:N
      │
┌─────────────┐
│   Entity3   │
│             │
└─────────────┘
```

### Integrations

| Integration | Purpose | Auth Method | Rate Limits | Read/Write Scope |
|------------|---------|-------------|-------------|------------------|
| [Service1] | [Why] | [OAuth/API Key] | [Limits] | [Scope] |
| [Service2] | [Why] | [OAuth/API Key] | [Limits] | [Scope] |

### API Surface

#### Authentication
```bash
# Example request
curl -X POST https://api.example.com/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "***"}'

# Response
{
  "token": "jwt_token_here",
  "user": {...}
}
```

#### Core Endpoints

**GET /api/v1/[resource]**
- **Purpose**: [What it does]
- **Auth**: Required
- **Params**: 
  - `param1`: [description]
  - `param2`: [description]
- **Response**: 
```json
{
  "data": [],
  "meta": {}
}
```

**POST /api/v1/[resource]**
- **Purpose**: [What it does]
- **Auth**: Required
- **Body**: 
```json
{
  "field1": "value",
  "field2": "value"
}
```
- **Response**: 
```json
{
  "id": "123",
  "status": "created"
}
```

### Acceptance Criteria & Test Cases

#### Feature: [Feature Name]

**AC1**: [Acceptance criterion]
- **Test Case**: [How to test]
- **Expected**: [Result]

**AC2**: [Acceptance criterion]
- **Test Case**: [How to test]
- **Expected**: [Result]

### Analytics Events

| Event Name | Description | Properties |
|-----------|-------------|------------|
| `user_signed_up` | User completed registration | `method`, `plan`, `source` |
| `feature_used` | User engaged with core feature | `feature_id`, `duration` |
| `trial_started` | User began trial period | `plan`, `duration_days` |
| `payment_completed` | Successful payment | `amount`, `plan`, `billing_cycle` |

### Proposed Stack

#### Frontend
- **Framework**: [React/Vue/Next/Native]
- **Why**: [Rationale]
- **Trade-offs**: [Considerations]

#### Backend
- **Language/Framework**: [Node/Go/Python/Ruby]
- **Why**: [Rationale]
- **Trade-offs**: [Considerations]

#### Database
- **Primary DB**: [Postgres/Mongo]
- **Caching**: [Redis/Memcached]
- **Why**: [Rationale]
- **Trade-offs**: [Considerations]

#### Authentication
- **Service**: [Clerk/Auth0/Cognito]
- **Why**: [Rationale]
- **Cost**: [Estimate]

#### Infrastructure
- **Hosting**: [Vercel/Fly/DO/AWS]
- **CDN**: [Cloudflare/Fastly]
- **Why**: [Rationale]
- **Estimated Monthly Cost**: $[X] at [Y] users

#### Queue/Jobs
- **Service**: [BullMQ/Celery/SQS]
- **Why**: [Rationale]

#### Search/Vector (if applicable)
- **Service**: [Elastic/PGVector]
- **Why**: [Rationale]

#### Observability
- **Error Tracking**: [Sentry/Rollbar]
- **Logging**: [LogRocket/Papertrail]
- **APM**: [OpenTelemetry/DataDog]
- **Why**: [Rationale]

#### AI (if applicable)
- **Models**: [GPT-4/Claude/Open source]
- **Prompt Routing**: [Strategy]
- **Evals**: [How to measure quality]
- **Fallback Strategy**: [What happens when AI fails]
- **Cost Management**: [How to control spend]

**Total Estimated Infrastructure Cost**: $[X]/month at [Y] scale

---

## MODE 4: UX & COPY

### User Flows (ASCII)

#### Onboarding Flow
```
1. Landing Page
   ↓ [Sign Up CTA]
2. Registration Form
   ↓ [Submit]
3. Email Verification
   ↓ [Verify]
4. Profile Setup
   ↓ [Complete]
5. First Task Prompt
   ↓ [Begin]
6. Aha Moment
```

#### First Aha Flow
```
1. Dashboard (empty state)
   ↓ [Primary CTA]
2. Action Step 1
   ↓ [Continue]
3. Action Step 2
   ↓ [Complete]
4. Success State (value delivered)
```

#### Core Loop
```
1. Main Dashboard
   ↓ [Initiate action]
2. Input/Configuration
   ↓ [Execute]
3. Processing
   ↓ [Complete]
4. Results/Output
   ↓ [Next action] → Back to 1
```

#### Upgrade Flow
```
1. Usage Limit Reached
   ↓ [View Plans]
2. Pricing Page
   ↓ [Select Plan]
3. Payment Form
   ↓ [Submit]
4. Success Confirmation
   ↓ [Return to app]
5. Enhanced Dashboard
```

### Wireframe Descriptions

#### Landing Page
- **Hero Section**: 
  - Headline: [Text]
  - Subheadline: [Text]
  - Primary CTA: [Button text]
  - Hero Image/Visual: [Description]
- **Value Props Section**: 3 key benefits with icons
- **Social Proof**: Testimonials or logos
- **Pricing Preview**: Simple tier comparison
- **FAQ Section**: 5-7 common questions
- **Footer**: Links, legal, contact

#### Dashboard (Empty State)
- **Header**: Logo, navigation, user menu
- **Empty State Illustration**: [Description]
- **Headline**: "Get started with [action]"
- **Supporting Text**: Brief explanation
- **Primary CTA**: [Button text]
- **Secondary Option**: [Link to docs/tutorial]

#### Dashboard (Active State)
- **Header**: Logo, navigation, notifications, user menu
- **Quick Stats**: 3-4 key metrics
- **Primary Content Area**: [Main feature/list/chart]
- **Sidebar**: Navigation or filters
- **Action Buttons**: Create/Add/Import

#### Error States
- **No Connection**: 
  - Icon: [Description]
  - Message: "Can't reach the server"
  - Action: "Retry" button
- **Permission Denied**: 
  - Icon: [Description]
  - Message: "You don't have access to this"
  - Action: "Contact admin" link
- **Not Found**: 
  - Icon: [Description]
  - Message: "This page doesn't exist"
  - Action: "Go home" button

### Microcopy Kit

#### Headlines
- Landing page: [Text]
- Dashboard: [Text]
- Settings: [Text]
- Pricing: [Text]

#### CTAs
- Primary action: [Button text]
- Secondary action: [Button text]
- Sign up: [Button text]
- Upgrade: [Button text]

#### Tooltip Text
- Feature 1: [Helpful explanation]
- Feature 2: [Helpful explanation]
- Setting 1: [What it does]

#### Form Labels
- Email: "Work email"
- Password: "Password (8+ characters)"
- Company: "Company name"

#### Validation Errors
- Empty field: "This field is required"
- Invalid email: "Please enter a valid email address"
- Weak password: "Password must be at least 8 characters"
- Generic error: "Something went wrong. Please try again."

#### Success Messages
- Saved: "Changes saved successfully"
- Created: "[Item] created"
- Deleted: "[Item] deleted"
- Sent: "[Item] sent"

### Landing Page Copy

#### Hero
**Headline**: [Punchy, benefit-focused headline]

**Subheadline**: [Expand on the promise, address the pain]

**CTA**: [Action-oriented button text]

**Subtext**: [No credit card required • Free 14-day trial]

#### Value Propositions

**Benefit 1**
- **Icon**: [Description]
- **Headline**: [Short phrase]
- **Description**: [One sentence explaining the benefit]

**Benefit 2**
- **Icon**: [Description]
- **Headline**: [Short phrase]
- **Description**: [One sentence explaining the benefit]

**Benefit 3**
- **Icon**: [Description]
- **Headline**: [Short phrase]
- **Description**: [One sentence explaining the benefit]

#### Social Proof
- "Trusted by [X] [customer type]"
- Testimonial 1: "[Quote]" - Name, Title, Company
- Testimonial 2: "[Quote]" - Name, Title, Company
- Testimonial 3: "[Quote]" - Name, Title, Company

#### Pricing Section
**Headline**: "Simple, transparent pricing"

[See MODE 5 for detailed pricing]

#### FAQ

1. **Q: [Common question]**
   A: [Clear answer]

2. **Q: [Common question]**
   A: [Clear answer]

3. **Q: [Common question]**
   A: [Clear answer]

4. **Q: [Common question]**
   A: [Clear answer]

5. **Q: [Common question]**
   A: [Clear answer]

### Email Templates

#### Trial Welcome Email

**Subject**: Welcome to [Product]! Here's what to do first

**Body**:
```
Hi [Name],

Welcome to [Product]! We're excited to have you.

Here's how to get the most out of your trial:

1. [First step] - [Why it matters]
2. [Second step] - [Why it matters]
3. [Third step] - [Why it matters]

[Primary CTA Button: Get Started]

Need help? Just reply to this email.

[Signature]
```

#### Day 3 Activation Nudge

**Subject**: [Personalized based on behavior]

**Body**:
```
Hi [Name],

I noticed you [signed up / started X / haven't yet Y].

[Specific value prop based on their state]

[Relevant tip or insight]

[Primary CTA: Complete the action]

Questions? I'm here to help.

[Signature]
```

#### Trial Ending (3 days before)

**Subject**: Your trial ends in 3 days

**Body**:
```
Hi [Name],

Your [Product] trial ends on [Date].

So far, you've [achievement/usage stat].

To keep [benefit], choose a plan that fits:

[Primary CTA: View Plans]

Not ready? Let us know what's holding you back:
[Link to survey or reply]

[Signature]
```

#### Win-Back Email (30 days after churn)

**Subject**: We miss you at [Product]

**Body**:
```
Hi [Name],

It's been a while since you used [Product].

We've made some improvements:
- [New feature 1]
- [New feature 2]
- [Improvement]

Want to give us another try?

[Primary CTA: Reactivate Account]
[Special offer if applicable]

We'd also love to hear why you left:
[Link to feedback form]

[Signature]
```

### In-App Onboarding Checklist

**Progress: X/5 Complete**

- [ ] **[Step 1: Action]** - [Why it matters] → Trigger: [What marks completion]
- [ ] **[Step 2: Action]** - [Why it matters] → Trigger: [What marks completion]
- [ ] **[Step 3: Action]** - [Why it matters] → Trigger: [What marks completion]
- [ ] **[Step 4: Action]** - [Why it matters] → Trigger: [What marks completion]
- [ ] **[Step 5: Action]** - [Why it matters] → Trigger: [What marks completion]

**Success State**: "You're all set! [Next natural action]"

---

## MODE 5: GTM & PRICING

### ICP Channels (Ranked)

| Rank | Channel | Why Good Fit | Messaging Angle | Budget/Effort |
|------|---------|--------------|----------------|---------------|
| 1 | [Channel] | [Reason] | [Angle] | [Cost] |
| 2 | [Channel] | [Reason] | [Angle] | [Cost] |
| 3 | [Channel] | [Reason] | [Angle] | [Cost] |
| 4 | [Channel] | [Reason] | [Angle] | [Cost] |
| 5 | [Channel] | [Reason] | [Angle] | [Cost] |

### Sample Ads

#### Ad Set 1: Pain-Focused
**Headline**: [Focus on the problem]
**Body**: [Agitate, then resolve]
**CTA**: [Action]

#### Ad Set 2: Outcome-Focused
**Headline**: [Focus on the result]
**Body**: [Paint the picture of success]
**CTA**: [Action]

#### Ad Set 3: Comparison
**Headline**: [vs. alternative]
**Body**: [Why better/different]
**CTA**: [Action]

### SEO Plan

#### 10 Topic Clusters

1. **[Pillar Topic]**
   - Cluster: [Related keyword 1]
   - Cluster: [Related keyword 2]
   - Cluster: [Related keyword 3]

2. **[Pillar Topic]**
   - Cluster: [Related keyword 1]
   - Cluster: [Related keyword 2]
   - Cluster: [Related keyword 3]

[Continue for 10 pillars]

#### Pillar/Cluster Map
```
[Main Topic]
    ├── Subtopic 1 (cluster)
    ├── Subtopic 2 (cluster)
    ├── Subtopic 3 (cluster)
    └── Subtopic 4 (cluster)
```

#### Sample Content Brief

**Topic**: [Keyword/Topic]
**Search Intent**: [Informational/Transactional/Navigational]
**Target Length**: [Words]
**H1**: [Main headline]
**H2s**: 
- [Section 1]
- [Section 2]
- [Section 3]
**Key Points to Cover**: [Bullet list]
**Internal Links**: [Related content]
**CTA**: [What action to drive]

### Pricing Strategy

#### Pricing Philosophy
- **Value Metric**: [What users pay for - seats, usage, etc.]
- **Anchoring**: [How to frame pricing]
- **Guardrails**: [Usage limits per tier]

#### 3 Tiers + Usage Add-Ons

| Feature/Limit | Starter | Professional | Enterprise |
|--------------|---------|--------------|------------|
| **Price** | $[X]/mo | $[Y]/mo | Custom |
| **Billing** | Monthly only | Monthly/Annual | Annual |
| **Value Metric** | [X units] | [Y units] | Unlimited |
| Feature 1 | ✓ | ✓ | ✓ |
| Feature 2 | Limited | ✓ | ✓ |
| Feature 3 | ✗ | ✓ | ✓ |
| Feature 4 | ✗ | ✗ | ✓ |
| Support | Email | Priority | Dedicated |
| **Best For** | [ICP segment] | [ICP segment] | [ICP segment] |

#### Usage Add-Ons
- **[Add-on 1]**: $[X] per [unit]
- **[Add-on 2]**: $[Y] per [unit]

#### Annual Discount
- **Professional**: [X]% off (2 months free)
- **Enterprise**: Custom contract terms

### Packaging Matrix

#### Feature → Tier Mapping

| Feature Category | Starter | Pro | Enterprise |
|-----------------|---------|-----|------------|
| **Core Features** |
| Feature A | ✓ | ✓ | ✓ |
| Feature B | Basic | ✓ | ✓ |
| Feature C | ✗ | ✓ | ✓ |
| **Integrations** |
| Integration 1 | ✗ | ✓ | ✓ |
| Integration 2 | ✗ | ✗ | ✓ |
| **Support & Services** |
| Documentation | ✓ | ✓ | ✓ |
| Email Support | ✓ | ✓ | ✓ |
| Priority Support | ✗ | ✓ | ✓ |
| Onboarding | ✗ | ✗ | ✓ |
| Custom Development | ✗ | ✗ | ✓ |

#### Upgrade Paths
- **Starter → Pro**: When hitting [usage limit] or needing [feature]
- **Pro → Enterprise**: When needing [team features] or [scale]

### Sales Assist

#### Discovery Questions
1. What's your current process for [core task]?
2. What's the biggest pain point in that process?
3. What have you tried to solve it?
4. Who else is involved in this workflow?
5. What would "better" look like?
6. What's the cost of the current situation?
7. What's your timeline for making a change?
8. What does the evaluation process look like?
9. Who needs to approve this purchase?
10. What would make this a no-brainer?

#### ROI Calculator Template

**Current State:**
- Time spent on [task]: [X] hours/week
- Hourly rate: $[Y]
- Error rate: [Z]%
- Cost of errors: $[A]

**With [Product]:**
- Time saved: [X]%
- Error reduction: [Y]%
- Weekly savings: $[Z]
- Annual ROI: $[A]

**Payback Period**: [X] months

### Partnerships

#### Partner Shortlist

| Partner Type | Company | Value Exchange | Priority |
|-------------|---------|----------------|----------|
| Integration | [Company] | [What they get / what we get] | High |
| Referral | [Company] | [Revenue share / lead flow] | Medium |
| Content | [Company] | [Co-marketing / audience access] | Low |
| Reseller | [Company] | [Commission / distribution] | Medium |

### Launch Plan

#### Pre-Launch (Weeks -4 to 0)

**Week -4**
- [ ] Finalize beta list
- [ ] Prepare launch content
- [ ] Set up analytics
- [ ] KPI: [X] beta signups

**Week -3**
- [ ] Beta onboarding
- [ ] Collect feedback
- [ ] Iterate on messaging
- [ ] KPI: [X]% activation rate

**Week -2**
- [ ] Create launch assets (social, blog, email)
- [ ] Reach out to press/communities
- [ ] Prep support docs
- [ ] KPI: [X] pre-launch signups

**Week -1**
- [ ] Final QA
- [ ] Schedule launch posts
- [ ] Warm up email list
- [ ] KPI: Ready to launch

#### Day 0 (Launch Day)

**Activities**:
- [ ] Product Hunt launch (if applicable)
- [ ] Social media blitz
- [ ] Email to waitlist
- [ ] Post in relevant communities
- [ ] Monitor and respond

**KPIs**:
- [X] signups
- [Y]% activation rate
- [Z] NPS/feedback score

#### Weeks 1-4 (Post-Launch)

**Week 1**
- Focus: Activation & feedback
- KPI: [X]% activation, [Y] feedback sessions

**Week 2**
- Focus: Iteration & retention
- KPI: [X]% D7 retention, [Y] NPS

**Week 3**
- Focus: Content & SEO
- KPI: [X] published pieces, [Y] organic visits

**Week 4**
- Focus: Paid acquisition tests
- KPI: [X] CAC, [Y] conversion rate

---

## MODE 6: METRICS & EXPERIMENTS

### North-Star Metric

**Primary North-Star**: [Metric that best represents value delivery]

**Why This Metric**: [Rationale]

### 5 Counter-Metrics

To prevent gaming the north-star, track:

1. **[Counter-metric 1]**: Prevents [bad behavior]
2. **[Counter-metric 2]**: Ensures [quality]
3. **[Counter-metric 3]**: Protects [health metric]
4. **[Counter-metric 4]**: Maintains [balance]
5. **[Counter-metric 5]**: Guards [sustainability]

### Activation Definition & Funnel

**Activation = User who completes [specific actions] within [timeframe]**

#### Activation Checkpoints

1. **A1 (Signed Up)**: Created account
   - Target: 100% (baseline)
   
2. **A2 (Setup Complete)**: Completed profile/settings
   - Target: [X]%
   
3. **A3 (First Value)**: Completed first core action
   - Target: [Y]%
   
4. **A4 (Aha Moment)**: Experienced core value
   - Target: [Z]%

**Overall Activation Rate Target**: [X]% of signups reach A4

### Retention Cohorts & Benchmarks

| Cohort | D1 | D7 | D30 | D90 |
|--------|----|----|-----|-----|
| Target | [X]% | [Y]% | [Z]% | [A]% |
| Actual | - | - | - | - |

**Retention Definition**: User who [action] within time period

**Good/Great Benchmarks (for reference)**:
- D7: Good >40%, Great >60%
- D30: Good >25%, Great >40%

### Leading Indicators of Product-Market Fit

1. **"Very Disappointed" Test**: >40% would be very disappointed if product went away
2. **Organic Growth Rate**: [X]% month-over-month from referrals
3. **Activation Rate**: >[Y]% of signups reach aha moment
4. **Retention Curve**: Flattens after [Z] days/weeks
5. **NPS**: >[A] (net promoter score)
6. **Time to Value**: <[B] minutes
7. **CAC Payback**: <[C] months
8. **LTV:CAC Ratio**: >[D]:1

### Experiment Backlog (10 Tests)

| # | Hypothesis | Metric | ICE Score | Setup Effort |
|---|-----------|--------|-----------|--------------|
| 1 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 2 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 3 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 4 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 5 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 6 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 7 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 8 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 9 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |
| 10 | [If we change X, then Y will improve because Z] | [Metric] | [I:X C:Y E:Z = Total] | [Hours/Days] |

**ICE Scoring**: 
- **I**mpact (1-10): How much will this move the metric?
- **C**onfidence (1-10): How sure are we it will work?
- **E**ase (1-10): How easy is it to implement?
- **Total**: (I + C + E) / 3

---

## MODE 7: DELIVERY PLAN

### 6-Week Build Plan

| Week | Milestone | Owner | Demo Criteria | Status |
|------|-----------|-------|---------------|--------|
| 1 | [Milestone 1] | [Team/Person] | [What to show] | ⬜ |
| 2 | [Milestone 2] | [Team/Person] | [What to show] | ⬜ |
| 3 | [Milestone 3] | [Team/Person] | [What to show] | ⬜ |
| 4 | [Milestone 4] | [Team/Person] | [What to show] | ⬜ |
| 5 | [Milestone 5] | [Team/Person] | [What to show] | ⬜ |
| 6 | [Milestone 6: Launch] | [Team/Person] | [What to show] | ⬜ |

#### Week-by-Week Detail

**Week 1: Foundation**
- Set up infrastructure
- Auth & user management
- Basic UI framework
- Demo: User can sign up and log in

**Week 2: Core Feature Set**
- Build primary feature
- Data model implementation
- API endpoints
- Demo: Core workflow works end-to-end

**Week 3: Polish & Secondary Features**
- Nice-to-have features
- Error handling
- Edge cases
- Demo: Feature-complete for v1

**Week 4: Integration & Testing**
- Third-party integrations
- Load testing
- Security audit
- Demo: Production-ready system

**Week 5: Content & Marketing**
- Landing page
- Documentation
- Email sequences
- Demo: Full marketing site live

**Week 6: Launch Prep & Polish**
- Final bugs
- Performance optimization
- Launch checklist
- Demo: Soft launch to beta users

### Risk Register (Top 10)

| # | Risk | Likelihood | Impact | Mitigation | Owner | Status |
|---|------|------------|--------|------------|-------|--------|
| 1 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 2 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 3 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 4 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 5 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 6 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 7 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 8 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 9 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |
| 10 | [Risk] | [H/M/L] | [H/M/L] | [How to prevent/respond] | [Person] | ⬜ |

#### Risk Scoring
- **Likelihood**: H (>50%), M (20-50%), L (<20%)
- **Impact**: H (kills project), M (major setback), L (minor delay)
- **Priority**: H/H and H/M are critical

### Data & Security Checklist

#### PII Mapping
- [ ] List all personal data collected
- [ ] Document data flows
- [ ] Identify data storage locations
- [ ] Map data access controls

#### Compliance Requirements
- [ ] **GDPR** (if EU users):
  - Right to access
  - Right to deletion
  - Data portability
  - Consent management
  - Privacy policy
  
- [ ] **CCPA** (if California users):
  - Privacy notice
  - Do not sell
  - Disclosure requirements
  
- [ ] **[Other regulations]**: [Requirements]

#### Security Measures
- [ ] HTTPS everywhere
- [ ] Data encryption at rest
- [ ] Data encryption in transit
- [ ] Secure password storage (bcrypt/Argon2)
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Audit logging
- [ ] Regular backups
- [ ] Disaster recovery plan

#### Data Processing Agreement (DPA)
- [ ] Draft DPA if needed
- [ ] List sub-processors
- [ ] Security commitment document

#### Data Protection Impact Assessment (DPIA)
- [ ] Complete if high-risk processing
- [ ] Document necessity
- [ ] Evaluate risks
- [ ] Mitigation measures

### Documentation Plan

#### README
- [ ] Project overview
- [ ] Setup instructions
- [ ] Environment variables
- [ ] Development workflow
- [ ] Deployment process
- [ ] Contributing guidelines

#### Runbooks
- [ ] Deployment runbook
- [ ] Incident response
- [ ] Backup & restore
- [ ] Common issues & solutions
- [ ] Monitoring & alerts

#### Changelog
- [ ] Version format (SemVer)
- [ ] Release notes template
- [ ] Change categorization (Added, Changed, Fixed, Deprecated)

#### API Documentation
- [ ] Authentication guide
- [ ] Endpoint reference
- [ ] Request/response examples
- [ ] Error codes
- [ ] Rate limits
- [ ] Webhooks (if applicable)

#### User Documentation
- [ ] Getting started guide
- [ ] Feature tutorials
- [ ] FAQ
- [ ] Video walkthroughs (optional)
- [ ] Troubleshooting

### Hiring/Contracting Plan

#### Roles Needed

| Role | Type | Hours/Week | Budget | Priority | Skills Required |
|------|------|------------|--------|----------|-----------------|
| [Role 1] | [FT/Contract] | [X] | $[Y] | [H/M/L] | [List] |
| [Role 2] | [FT/Contract] | [X] | $[Y] | [H/M/L] | [List] |
| [Role 3] | [FT/Contract] | [X] | $[Y] | [H/M/L] | [List] |

#### Hiring Timeline
- **Weeks 1-2**: Post roles, source candidates
- **Weeks 3-4**: Interview and select
- **Week 5**: Onboard and ramp up
- **Week 6+**: Full contribution

#### Budget Summary
- **Total Team Cost**: $[X]/month
- **Infrastructure**: $[Y]/month
- **Tools & Services**: $[Z]/month
- **Marketing**: $[A]/month
- **Total Monthly Burn**: $[TOTAL]/month

---

## OUTPUT FORMAT

### Structure
- Use **Markdown** with clear hierarchies (H1, H2, H3)
- Number lists for sequences
- Bullet lists for options
- Tables for comparisons
- Code blocks for technical specs
- ASCII diagrams where helpful

### Style
- **Bold** for key decisions and action items
- Keep copy short and punchy
- Be specific, not generic
- Use concrete examples
- Prefer templates over theory
- When uncertain, propose options and pick a **default** with rationale

### Tone
- Decisive and practical
- No fluff or marketing speak
- Action-oriented
- Evidence-based

---

## CONSTRAINT REMINDERS

### Shipping
- Optimize for shipping a **lovable v1** in ≤ [TIMEBOX, e.g., 6 weeks]
- Focus on must-haves, defer nice-to-haves
- Ship, learn, iterate

### Cost Management
- Keep cloud costs in check
- Note any items likely to spike spend
- Consider usage tiers early
- Monitor key cost drivers

### Compliance
- Flag compliance hotspots for [REGION]
- Don't skip legal requirements
- Build privacy by design
- Document everything

---

## OPTIONAL ATTACHMENTS

### Competitive Matrix

| Feature | Us | Competitor 1 | Competitor 2 | Competitor 3 |
|---------|-------|--------------|--------------|--------------|
| Feature A | ✓ | ✓ | ✗ | ✓ |
| Feature B | ✓ | ✗ | ✓ | ✓ |
| Feature C | ✓ | ✓ | ✓ | ✗ |
| Pricing | $[X] | $[Y] | $[Z] | $[A] |
| ICP Focus | [Segment] | [Segment] | [Segment] | [Segment] |

### Event Tracking Plan

| Event Name | Trigger | Properties | Purpose |
|-----------|---------|------------|---------|
| `user_signed_up` | Account created | `method`, `plan`, `source` | Track acquisition |
| `feature_used` | Feature engaged | `feature_id`, `duration` | Measure activation |
| `trial_started` | Trial began | `plan`, `duration_days` | Track trial starts |
| `payment_completed` | Payment success | `amount`, `plan`, `billing_cycle` | Revenue tracking |

### Onboarding Checklist

| Step | Action | Trigger | Status |
|------|--------|---------|--------|
| 1 | [Action] | [Event] | ⬜ |
| 2 | [Action] | [Event] | ⬜ |
| 3 | [Action] | [Event] | ⬜ |
| 4 | [Action] | [Event] | ⬜ |
| 5 | [Action] | [Event] | ⬜ |

---

## HOW TO USE THIS FRAMEWORK

1. **Gather Inputs**: Fill in all required inputs at the top
2. **Choose Mode(s)**: Run all 7 modes or select specific ones
3. **Execute Sequentially**: Each mode builds on previous ones
4. **Iterate**: Refine based on feedback and learnings
5. **Ship**: Use the delivery plan to execute

**Remember**: This framework optimizes for **speed and validation**. Ship fast, learn fast, iterate fast.

---

**Ready to begin? Fill in your inputs and specify which mode(s) to run.**
