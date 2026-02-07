# Quick Start Guide

## Prerequisites
- Node.js 20+ installed
- npm 10+ installed

## Installation & Setup

### 1. Install Dependencies
```bash
cd C:\Users\omrak\Desktop\Hak\alumni-platform
npm install
```

### 2. Start Database (Docker)
```bash
npm run docker:up
```

### 3. Setup Database
```bash
# Generate Prisma Client
npx prisma generate --workspace=@alumni/backend

# Run migrations
npx prisma migrate dev --name init --workspace=@alumni/backend
```

### 4. Start Development Servers
```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000

## Default Test Accounts

After seeding the database, you can use these accounts:

**Admin**:
- Email: admin@gec.edu
- Password: Admin@123

**Alumni**:
- Email: alumni1@example.com to alumni50@example.com
- Password: Password@123

**Employer**:
- Email: employer1@example.com to employer10@example.com
- Password: Password@123

## Features Available

### ✅ Working Features
1. **Homepage** - Hero section with features
2. **Registration** - Multi-step form for Alumni/Employer
3. **Login** - JWT authentication
4. **Dashboard** - Stats and quick actions
5. **Alumni Directory** - Browse alumni with filters
6. **Job Portal** - View and apply to jobs
7. **Events** - Browse and register for events
8. **Donations** - Make donations with purpose selection

### 🔄 Mock Data
Currently using mock data for:
- Alumni profiles
- Job listings
- Events
- Donations

### 🚧 To Be Implemented
- Backend API endpoints (routes are placeholders)
- Database seed script
- Payment gateway integration (Razorpay)
- File upload (AWS S3)
- Email notifications
- OAuth2 login

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (frontend)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill process on port 4000 (backend)
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### Database Connection Error
```bash
# Restart Docker services
npm run docker:down
npm run docker:up
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## Next Steps

1. **Implement Backend Routes**
   - Complete user, alumni, job, donation, event routes
   - Add proper validation and error handling

2. **Database Seeding**
   - Create seed script in `apps/backend/prisma/seed.ts`
   - Run `npm run db:seed`

3. **Payment Integration**
   - Set up Razorpay account
   - Add payment gateway keys to `.env`
   - Implement payment flow in donation routes

4. **Testing**
   - Write unit tests for services
   - Add integration tests for API
   - Create E2E tests for critical flows

## Project Structure

```
alumni-platform/
├── apps/
│   ├── backend/          # Express API
│   │   ├── src/
│   │   │   ├── routes/   # API routes
│   │   │   ├── middleware/ # Auth, logging, etc.
│   │   │   └── utils/    # Prisma, Redis, Logger
│   │   └── prisma/       # Database schema
│   └── frontend/         # React SPA
│       └── src/
│           ├── pages/    # Page components
│           ├── components/ # Reusable components
│           ├── services/ # API services
│           └── store/    # Redux store
├── packages/
│   └── shared/           # Shared types
└── docs/                 # Documentation
```
