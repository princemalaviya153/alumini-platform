# Database Migration and Seed Data Plan

## Migration Strategy

### Development Workflow

1. **Create Migration**
   ```bash
   npx prisma migrate dev --name <migration_name>
   ```
   - Creates SQL migration file
   - Applies to development database
   - Regenerates Prisma Client

2. **Review Migration**
   - Check generated SQL in `prisma/migrations/`
   - Verify schema changes
   - Test with sample data

3. **Apply to Staging**
   ```bash
   npx prisma migrate deploy
   ```

4. **Apply to Production**
   ```bash
   npx prisma migrate deploy
   ```
   - Run during maintenance window
   - Create database backup first
   - Monitor for errors

### Migration Files Structure

```
prisma/migrations/
├── 20260207_init/
│   └── migration.sql          # Initial schema
├── 20260214_add_mentorship/
│   └── migration.sql          # Phase 2 features
├── 20260228_add_analytics/
│   └── migration.sql          # Phase 3 features
└── migration_lock.toml
```

### Initial Migration (Phase 1)

**File**: `20260207_init/migration.sql`

Creates all core tables:
- users
- alumni
- employers
- job_posts
- job_applications
- donations
- events
- event_registrations
- audit_logs

### Phase 2 Migration

**File**: `20260214_add_mentorship/migration.sql`

Adds:
- success_stories
- connections
- messages

### Rollback Strategy

```bash
# Mark migration as rolled back
npx prisma migrate resolve --rolled-back <migration_name>

# Restore from backup
pg_restore -d alumni_db backup.sql
```

---

## Seed Data Plan

### Purpose

Seed data provides:
- Sample users for testing
- Realistic data for development
- Demo data for presentations
- Performance testing baseline

### Seed Script Structure

**File**: `prisma/seed.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Create admin user
  await seedAdmin();

  // 2. Create alumni users
  await seedAlumni(50);

  // 3. Create employer users
  await seedEmployers(10);

  // 4. Create job posts
  await seedJobs(20);

  // 5. Create events
  await seedEvents(10);

  // 6. Create donations
  await seedDonations(30);

  // 7. Create job applications
  await seedApplications(50);

  console.log('✅ Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

### Seed Data Details

#### 1. Admin User

```typescript
async function seedAdmin() {
  const admin = await prisma.user.create({
    data: {
      email: 'admin@gec.edu',
      passwordHash: await bcrypt.hash('Admin@123', 12),
      role: 'ADMIN',
      isVerified: true,
    },
  });

  console.log('✅ Admin user created');
  return admin;
}
```

**Credentials**:
- Email: `admin@gec.edu`
- Password: `Admin@123`

#### 2. Alumni Users (50 users)

**Batches**: 2015-2020  
**Departments**: Computer Science, Electrical, Mechanical, Civil  
**Companies**: Google, Microsoft, Amazon, TCS, Infosys, Wipro, Accenture

```typescript
async function seedAlumni(count: number) {
  const batches = ['2015', '2016', '2017', '2018', '2019', '2020'];
  const departments = ['Computer Science', 'Electrical', 'Mechanical', 'Civil'];
  const companies = ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys'];
  const positions = ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'Manager'];
  const locations = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune'];

  for (let i = 1; i <= count; i++) {
    const user = await prisma.user.create({
      data: {
        email: `alumni${i}@example.com`,
        passwordHash: await bcrypt.hash('Password@123', 12),
        role: 'ALUMNI',
        isVerified: true,
      },
    });

    await prisma.alumni.create({
      data: {
        userId: user.id,
        fullName: `Alumni User ${i}`,
        batchYear: batches[Math.floor(Math.random() * batches.length)],
        department: departments[Math.floor(Math.random() * departments.length)],
        currentCompany: companies[Math.floor(Math.random() * companies.length)],
        currentPosition: positions[Math.floor(Math.random() * positions.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        bio: `Passionate professional with ${3 + i % 10} years of experience.`,
        skills: ['JavaScript', 'Python', 'React', 'Node.js'].slice(0, 2 + i % 3),
        isMentor: i % 5 === 0, // 20% are mentors
      },
    });
  }

  console.log(`✅ Created ${count} alumni users`);
}
```

**Sample Credentials**:
- Email: `alumni1@example.com` to `alumni50@example.com`
- Password: `Password@123`

#### 3. Employer Users (10 companies)

```typescript
async function seedEmployers(count: number) {
  const companies = [
    { name: 'Tech Corp', industry: 'Technology' },
    { name: 'Finance Solutions', industry: 'Finance' },
    { name: 'Healthcare Plus', industry: 'Healthcare' },
    { name: 'Edu Systems', industry: 'Education' },
    { name: 'Retail Giants', industry: 'Retail' },
  ];

  for (let i = 0; i < count; i++) {
    const company = companies[i % companies.length];
    
    const user = await prisma.user.create({
      data: {
        email: `employer${i + 1}@example.com`,
        passwordHash: await bcrypt.hash('Password@123', 12),
        role: 'EMPLOYER',
        isVerified: true,
      },
    });

    await prisma.employer.create({
      data: {
        userId: user.id,
        companyName: `${company.name} ${i + 1}`,
        industry: company.industry,
        contactPerson: `HR Manager ${i + 1}`,
        contactEmail: user.email,
        isVerified: true,
      },
    });
  }

  console.log(`✅ Created ${count} employer users`);
}
```

#### 4. Job Posts (20 jobs)

```typescript
async function seedJobs(count: number) {
  const employers = await prisma.employer.findMany();
  const titles = [
    'Software Engineer',
    'Senior Developer',
    'Product Manager',
    'Data Scientist',
    'DevOps Engineer',
  ];

  for (let i = 0; i < count; i++) {
    await prisma.jobPost.create({
      data: {
        employerId: employers[i % employers.length].id,
        title: titles[i % titles.length],
        description: `Exciting opportunity for ${titles[i % titles.length]}`,
        location: 'Bangalore',
        jobType: ['FULL_TIME', 'PART_TIME', 'CONTRACT'][i % 3],
        experienceLevel: ['ENTRY', 'MID', 'SENIOR'][i % 3],
        salaryRange: '10-15 LPA',
        currency: 'INR',
        requiredSkills: ['JavaScript', 'React', 'Node.js'],
        requiredQualifications: ['Bachelor\'s in CS'],
        responsibilities: ['Develop features', 'Code reviews'],
        status: 'ACTIVE',
        postedAt: new Date(),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    });
  }

  console.log(`✅ Created ${count} job posts`);
}
```

#### 5. Events (10 events)

```typescript
async function seedEvents(count: number) {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  const eventTypes = ['REUNION', 'WEBINAR', 'WORKSHOP', 'NETWORKING'];
  const titles = [
    'Annual Alumni Reunion 2026',
    'Tech Talk: AI in Industry',
    'Career Development Workshop',
    'Networking Mixer',
  ];

  for (let i = 0; i < count; i++) {
    await prisma.event.create({
      data: {
        createdBy: admin!.id,
        title: titles[i % titles.length],
        description: `Join us for ${titles[i % titles.length]}`,
        eventType: eventTypes[i % eventTypes.length],
        startTime: new Date(Date.now() + (i + 1) * 7 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + (i + 1) * 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
        location: 'College Campus',
        maxAttendees: 100,
        isPublished: true,
      },
    });
  }

  console.log(`✅ Created ${count} events`);
}
```

#### 6. Donations (30 donations)

```typescript
async function seedDonations(count: number) {
  const alumni = await prisma.alumni.findMany();
  const purposes = ['Scholarship Fund', 'Infrastructure', 'Events', 'Research'];

  for (let i = 0; i < count; i++) {
    await prisma.donation.create({
      data: {
        alumniId: alumni[i % alumni.length].id,
        amount: (1000 + i * 500),
        currency: 'INR',
        purpose: purposes[i % purposes.length],
        paymentId: `pay_${Date.now()}_${i}`,
        paymentMethod: 'UPI',
        paymentGateway: 'Razorpay',
        status: 'COMPLETED',
        receiptNumber: `RCP${2026}${String(i + 1).padStart(4, '0')}`,
      },
    });
  }

  console.log(`✅ Created ${count} donations`);
}
```

### Running Seed Script

```bash
# Development
npm run db:seed

# Production (use with caution!)
NODE_ENV=production npm run db:seed
```

### Clearing Seed Data

```bash
# Reset database (development only)
npx prisma migrate reset

# This will:
# 1. Drop the database
# 2. Create a new database
# 3. Apply all migrations
# 4. Run seed script
```

---

## Data Validation

After seeding, verify data:

```bash
# Open Prisma Studio
npm run db:studio

# Or query directly
psql -d alumni_db -c "SELECT COUNT(*) FROM users;"
psql -d alumni_db -c "SELECT COUNT(*) FROM alumni;"
psql -d alumni_db -c "SELECT COUNT(*) FROM job_posts;"
```

**Expected Counts**:
- Users: 61 (1 admin + 50 alumni + 10 employers)
- Alumni: 50
- Employers: 10
- Job Posts: 20
- Events: 10
- Donations: 30

---

## Production Considerations

### DO NOT seed production with fake data

Instead:
1. Create only admin user manually
2. Import real alumni data from CSV
3. Let employers register organically
4. Monitor data quality

### Data Import Script

```typescript
// scripts/import-alumni.ts
import { parse } from 'csv-parse/sync';
import fs from 'fs';

async function importAlumni(csvPath: string) {
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const records = parse(csvContent, { columns: true });

  for (const record of records) {
    // Create user and alumni profile
    // Validate data
    // Handle duplicates
  }
}
```

---

## Backup Before Migration

```bash
# Create backup
pg_dump alumni_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore if needed
psql alumni_db < backup_20260207_120000.sql
```
