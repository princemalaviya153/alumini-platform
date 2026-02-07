# Smart Alumni Association System

A comprehensive web platform for Government Engineering College to connect alumni, facilitate networking, manage job opportunities, process donations, and organize events.

## 🚀 Features

### Phase 1 (MVP)
- ✅ User registration & authentication (email/password, OAuth)
- ✅ Profile management with privacy controls
- ✅ Alumni directory with advanced search
- ✅ Job portal (posting, applications, tracking)
- ✅ Donation portal with payment integration
- ✅ Event management and registrations

### Phase 2 (Planned)
- 🔄 Networking hub (connections, messaging)
- 🔄 Success story tracking
- 🔄 Feedback & surveys
- 🔄 Advanced search with AI recommendations

### Phase 3 (Future)
- 📋 Mentorship program
- 📋 Referral system
- 📋 Enhanced analytics
- 📋 Mobile PWA

## 🏗️ Architecture

**Monorepo Structure:**
```
alumni-platform/
├── apps/
│   ├── backend/          # Node.js + Express API
│   └── frontend/         # React + TypeScript SPA
├── packages/
│   └── shared/           # Shared types and utilities
├── docs/                 # Documentation
└── docker-compose.yml    # Local development setup
```

**Tech Stack:**
- **Frontend**: React 18, TypeScript, Material-UI, Redux Toolkit, React Query
- **Backend**: Node.js 20, Express, TypeScript, Prisma ORM
- **Database**: PostgreSQL 15, Redis 7
- **Payments**: Razorpay
- **Storage**: AWS S3
- **Deployment**: Docker, AWS (EC2, RDS, S3)

## 📋 Prerequisites

- Node.js 20+ and npm 10+
- Docker and Docker Compose
- PostgreSQL 15+ (or use Docker)
- Redis 7+ (or use Docker)

## 🛠️ Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd alumni-platform
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
- Database credentials
- JWT secrets
- OAuth client IDs
- Payment gateway keys
- AWS credentials

### 4. Start Database Services

```bash
npm run docker:up
```

This starts PostgreSQL and Redis in Docker containers.

### 5. Run Database Migrations

```bash
npm run db:migrate
```

### 6. Seed Database (Optional)

```bash
npm run db:seed
```

This creates sample data for development.

### 7. Start Development Servers

```bash
npm run dev
```

This starts both frontend and backend concurrently:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000
- **API Docs**: http://localhost:4000/api-docs

## 📚 Documentation

- [Complete Specification](./SPECIFICATION.md) - Detailed system requirements and architecture
- [API Documentation](./docs/openapi.yaml) - OpenAPI 3.0 specification
- [Data Models](./packages/shared/src/types/models.ts) - TypeScript interfaces
- [Database Schema](./apps/backend/prisma/schema.prisma) - Prisma schema

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run backend tests only
npm run test --workspace=@alumni/backend

# Run frontend tests only
npm run test --workspace=@alumni/frontend
```

## 🚢 Deployment

### Production Build

```bash
npm run build
```

### Docker Deployment

```bash
# Build images
docker build -t alumni-frontend ./apps/frontend
docker build -t alumni-backend ./apps/backend

# Run containers
docker-compose -f docker-compose.prod.yml up -d
```

### AWS Deployment

See [Deployment Guide](./docs/deployment.md) for detailed AWS setup instructions.

## 📊 Database Management

```bash
# Open Prisma Studio (GUI for database)
npm run db:studio

# Create a new migration
npm run db:migrate

# Deploy migrations to production
npm run db:migrate:prod

# Reset database (development only)
npx prisma migrate reset --workspace=@alumni/backend
```

## 🔒 Security

- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Password hashing with bcrypt (cost factor: 12)
- Input validation with Zod
- SQL injection prevention (Prisma ORM)
- XSS protection (Helmet.js)
- Rate limiting on API endpoints
- HTTPS/TLS 1.3 in production
- Audit logging for sensitive operations

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run build` | Build both applications for production |
| `npm test` | Run all tests |
| `npm run lint` | Lint all code |
| `npm run format` | Format code with Prettier |
| `npm run db:migrate` | Run database migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |
| `npm run docker:up` | Start Docker services |
| `npm run docker:down` | Stop Docker services |

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# View database logs
docker logs alumni-postgres

# Restart database
npm run docker:down && npm run docker:up
```

### Port Already in Use

```bash
# Find process using port 4000 (backend)
netstat -ano | findstr :4000

# Kill the process (Windows)
taskkill /PID <PID> /F
```

### Migration Errors

```bash
# Reset database (development only)
npx prisma migrate reset --workspace=@alumni/backend

# Regenerate Prisma client
npx prisma generate --workspace=@alumni/backend
```

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Email: support@alumni.gec.edu
- Documentation: [Wiki](./docs)

## 📄 License

This project is proprietary software for Government Engineering College.

## 👥 Team

- **Project Lead**: [Name]
- **Tech Lead**: [Name]
- **Backend Team**: [Names]
- **Frontend Team**: [Names]
- **DevOps**: [Name]

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-07
