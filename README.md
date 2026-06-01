# InterviewAI - AI-Powered Technical Interview Platform

A production-grade web platform that simulates AI-powered technical interviews with real-time chat, live coding, code execution, and performance analytics.

Built for **Incubation Center Assignment B12 S5 - Intensive Internship Week**.

## Features

- **Authentication System** - User registration, login, role management (Candidate/Interviewer/Admin), JWT sessions, protected routes
- **AI Interview Chat** - Real-time AI conversation with Google Gemini, streaming responses, technical question generation, follow-up questioning, AI code review and scoring
- **Live Coding Environment** - Browser-based Monaco code editor, multi-language support (JavaScript, TypeScript, Python, Java, C++, Go, Rust), real-time code execution via Piston API
- **Interview Session System** - Interview rooms, session tracking, live timer, WebSocket-based code sync, concurrent sessions, interview history
- **Analytics Dashboard** - Score trends (line chart), language distribution (pie chart), difficulty breakdown (bar chart), performance metrics, success rates
- **Real-Time Communication** - Socket.IO WebSocket for live code collaboration, typing indicators, session synchronization

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI | Tailwind CSS v4, CVA, Lucide Icons |
| Database | PostgreSQL + Prisma ORM |
| Authentication | NextAuth.js 4 (JWT + Credentials) |
| AI | Google Gemini 2.0 Flash (streaming) |
| Code Editor | Monaco Editor |
| Code Execution | Piston API (sandboxed, 8 languages) |
| Real-time | Socket.IO (WebSocket) |
| Charts | Recharts |
| Deployment | Docker + Docker Compose |

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (or use Docker Compose)
- (Optional) Google Gemini API key for AI features

### Quick Start with Docker

```bash
# Start PostgreSQL
docker compose up -d

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env if needed (defaults work with docker-compose)

# Push database schema
npx prisma db push

# Seed demo data
npm run db:seed

# Start development server (includes WebSocket)
npm run dev
```

### Manual Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and API keys

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# (Optional) Seed with demo data
npm run db:seed

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Demo Credentials

After seeding the database:
- **Candidate**: candidate@demo.com / password123
- **Interviewer**: interviewer@demo.com / password123

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Dashboard pages (with sidebar layout)
│   ├── interview/[id]/    # Interview room (full-screen split view)
│   └── api/               # API routes
│       ├── auth/          # NextAuth endpoints
│       ├── chat/          # AI chat (standard + streaming)
│       ├── interviews/    # Interview CRUD + complete
│       ├── code-execution/# Sandboxed code runner
│       ├── analytics/     # Performance analytics
│       └── users/         # Registration + profile
├── components/            # React components
│   ├── ui/               # Base UI (Button, Card, Input, Badge, Avatar)
│   ├── layout/           # Sidebar, Header
│   ├── chat/             # Chat panel with streaming
│   ├── editor/           # Monaco code editor with Socket sync
│   └── dashboard/        # Stats cards, charts, interview list
├── lib/                   # Utilities (auth, prisma, socket, utils)
├── types/                 # TypeScript interfaces
└── middleware.ts          # Route protection
```

## API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users | Register new user |
| PATCH | /api/users/profile | Update user profile |
| POST | /api/auth/[...nextauth] | Authentication |
| GET | /api/interviews | List user interviews |
| POST | /api/interviews | Create new interview |
| POST | /api/interviews/[id]/complete | End & score interview |
| GET | /api/chat?interviewId=X | Get chat history |
| POST | /api/chat | Send message (non-streaming) |
| POST | /api/chat/stream | Send message (streaming response) |
| POST | /api/code-execution | Execute code in sandbox |
| GET | /api/analytics | Get user analytics |

## Real-Time Features

The platform uses Socket.IO for real-time communication:
- **Code Synchronization** - Live code changes broadcast to all users in the same interview room
- **Typing Indicators** - See when other users are typing
- **User Presence** - Track who joins/leaves interview rooms
- **Message Broadcasting** - Real-time message delivery

## Engineering Highlights

- **Streaming AI** - Server-sent events from Gemini API streamed to client for real-time typing effect
- **Sandboxed Execution** - Code runs in isolated Piston containers (8 language support)
- **Graceful Fallbacks** - Demo mode without API key; simulated execution when Piston unavailable
- **JWT Auth** - Stateless authentication with role-based access
- **Optimistic UI** - Messages appear instantly, stream response follows
- **Auto-Scoring** - Interview scoring based on engagement + code correctness

## Deployment

### Docker

```bash
# Build and run everything
docker compose up -d

# Or build standalone
docker build -t interview-ai .
docker run -p 3000:3000 interview-ai
```

### Vercel

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy (WebSocket features require separate deployment)

## License

MIT
