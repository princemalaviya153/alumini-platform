# IMPORTANT: Start Docker Desktop First!

## Quick Fix Guide

### Issue 1: Docker Desktop Not Running
**Error**: `unable to get image 'postgres:15-alpine'`

**Solution**:
1. Open Docker Desktop application
2. Wait for it to fully start (whale icon in system tray should be steady)
3. Then run: `npm run docker:up`

### Issue 2: Prisma Client Not Generated
**Error**: `@prisma/client did not initialize yet`

**Solution**:
```bash
# Generate Prisma client with correct path
npx prisma generate --schema=./apps/backend/prisma/schema.prisma
```

### Issue 3: Backend Won't Start
This is because Prisma client isn't generated. Follow Issue 2 solution first.

## Complete Setup Steps (In Order)

```bash
# 1. Start Docker Desktop (manually from Windows)
# Wait for Docker to be ready

# 2. Start database services
npm run docker:up

# 3. Generate Prisma Client
npx prisma generate --schema=./apps/backend/prisma/schema.prisma

# 4. Run database migrations
npx prisma migrate dev --schema=./apps/backend/prisma/schema.prisma --name init

# 5. Start development servers
npm run dev
```

## Alternative: Run Without Docker

If you don't want to use Docker, you can:

1. Install PostgreSQL 15 locally
2. Install Redis 7 locally
3. Update `.env` file with your local database credentials
4. Then run steps 3-5 above

## Verify Everything Works

After setup:
- Frontend: http://localhost:3000 ✅
- Backend: http://localhost:4000/health ✅
- Database: Should connect without errors ✅

## Current Status

Based on your screenshot:
- ✅ Frontend is running (you can see the register page)
- ❌ Backend is not running (Prisma error)
- ❌ Docker is not started

**The registration is failing because the backend API isn't running!**
