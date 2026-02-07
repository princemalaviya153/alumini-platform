/**
 * Core Data Models - Smart Alumni Association System
 * TypeScript interfaces for all entities
 */

// ============================================================================
// ENUMS
// ============================================================================

export enum UserRole {
  ALUMNI = 'alumni',
  ADMIN = 'admin',
  MENTOR = 'mentor',
  EMPLOYER = 'employer',
  STUDENT = 'student',
}

export enum JobType {
  FULL_TIME = 'full-time',
  PART_TIME = 'part-time',
  CONTRACT = 'contract',
  INTERNSHIP = 'internship',
}

export enum ExperienceLevel {
  ENTRY = 'entry',
  MID = 'mid',
  SENIOR = 'senior',
}

export enum JobStatus {
  ACTIVE = 'active',
  CLOSED = 'closed',
  DRAFT = 'draft',
}

export enum ApplicationStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  SHORTLISTED = 'shortlisted',
  REJECTED = 'rejected',
  ACCEPTED = 'accepted',
}

export enum DonationStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum EventType {
  REUNION = 'reunion',
  WEBINAR = 'webinar',
  WORKSHOP = 'workshop',
  NETWORKING = 'networking',
  OTHER = 'other',
}

export enum RegistrationStatus {
  CONFIRMED = 'confirmed',
  WAITLISTED = 'waitlisted',
  CANCELLED = 'cancelled',
}

export enum ConnectionStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

// ============================================================================
// CORE ENTITIES
// ============================================================================

/**
 * User - Base authentication entity
 */
export interface User {
  id: string; // UUID
  email: string; // Unique, indexed
  passwordHash: string; // bcrypt hash
  role: UserRole;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastLogin: Date | null;
  
  // OAuth fields
  googleId?: string | null;
  linkedinId?: string | null;
  
  // Relations
  alumni?: Alumni;
  employer?: Employer;
}

/**
 * Alumni - Extended profile for alumni users
 */
export interface Alumni {
  id: string; // UUID
  userId: string; // FK to User
  
  // Personal Information
  fullName: string;
  batchYear: string; // e.g., "2020"
  department: string; // e.g., "Computer Science"
  rollNumber?: string | null;
  
  // Professional Information
  currentCompany: string | null;
  currentPosition: string | null;
  location: string | null; // City, Country
  bio: string | null; // Max 500 chars
  
  // Media
  profilePictureUrl: string | null;
  resumeUrl: string | null;
  
  // Social Links
  socialLinks: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    website?: string;
  };
  
  // Skills and Interests
  skills: string[]; // Array of skill tags
  interests: string[];
  
  // Mentorship
  isMentor: boolean;
  mentorshipAreas?: string[];
  
  // Privacy Settings
  privacySettings: {
    showEmail: boolean;
    showPhone: boolean;
    showLocation: boolean;
    showCompany: boolean;
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  user: User;
  jobApplications?: JobApplication[];
  donations?: Donation[];
  eventRegistrations?: EventRegistration[];
  successStories?: SuccessStory[];
  connectionsInitiated?: Connection[];
  connectionsReceived?: Connection[];
}

/**
 * Employer - Company/organization posting jobs
 */
export interface Employer {
  id: string; // UUID
  userId: string; // FK to User
  
  // Company Information
  companyName: string;
  industry: string;
  companySize?: string; // e.g., "50-200"
  website: string | null;
  description: string | null;
  logoUrl: string | null;
  
  // Contact Information
  contactPerson: string;
  contactEmail: string;
  contactPhone: string | null;
  
  // Location
  headquarters: string | null;
  
  // Verification
  isVerified: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  user: User;
  jobPosts?: JobPost[];
}

/**
 * JobPost - Job posting entity
 */
export interface JobPost {
  id: string; // UUID
  employerId: string; // FK to Employer
  
  // Job Details
  title: string;
  description: string; // Rich text (HTML)
  location: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  
  // Compensation
  salaryRange: string | null; // e.g., "10-15 LPA"
  currency: string; // ISO 4217 (INR, USD)
  
  // Requirements
  requiredSkills: string[];
  requiredQualifications: string[];
  responsibilities: string[];
  
  // Application
  applicationDeadline: Date | null;
  externalApplicationUrl: string | null; // If applying externally
  
  // Status
  status: JobStatus;
  postedAt: Date;
  expiresAt: Date;
  
  // Metrics
  viewCount: number;
  applicationCount: number;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  employer: Employer;
  applications?: JobApplication[];
}

/**
 * JobApplication - Application to a job
 */
export interface JobApplication {
  id: string; // UUID
  jobPostId: string; // FK to JobPost
  alumniId: string; // FK to Alumni
  
  // Application Details
  coverLetter: string | null;
  resumeUrl: string; // S3 URL
  
  // Status
  status: ApplicationStatus;
  appliedAt: Date;
  
  // Employer Notes
  employerNotes: string | null;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  jobPost: JobPost;
  alumni: Alumni;
}

/**
 * Donation - Donation transaction
 */
export interface Donation {
  id: string; // UUID
  alumniId: string; // FK to Alumni
  
  // Donation Details
  amount: number; // Decimal (2 places)
  currency: string; // ISO 4217 (INR, USD)
  purpose: string; // Scholarship, Infrastructure, Events, etc.
  message: string | null; // Optional message
  
  // Payment Information
  paymentId: string; // Payment gateway transaction ID
  paymentMethod: string; // Card, UPI, NetBanking, etc.
  paymentGateway: string; // Razorpay, Stripe
  
  // Status
  status: DonationStatus;
  
  // Receipt
  receiptUrl: string | null; // PDF URL
  receiptNumber: string | null; // Unique receipt number
  
  // Tax Information
  taxExemptionEligible: boolean;
  panNumber: string | null; // For tax exemption (India)
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  alumni: Alumni;
}

/**
 * Event - College event
 */
export interface Event {
  id: string; // UUID
  createdBy: string; // FK to User (admin)
  
  // Event Details
  title: string;
  description: string; // Rich text
  eventType: EventType;
  
  // Schedule
  startTime: Date;
  endTime: Date;
  timezone: string; // e.g., "Asia/Kolkata"
  
  // Location
  location: string; // Physical address or "Virtual"
  venueDetails: string | null;
  meetingLink: string | null; // For virtual events
  
  // Registration
  maxAttendees: number | null; // null = unlimited
  currentAttendees: number;
  registrationDeadline: Date | null;
  
  // Media
  bannerUrl: string | null;
  
  // Visibility
  isPublished: boolean;
  isFeatured: boolean;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  creator: User;
  registrations?: EventRegistration[];
}

/**
 * EventRegistration - User registration for an event
 */
export interface EventRegistration {
  id: string; // UUID
  eventId: string; // FK to Event
  alumniId: string; // FK to Alumni
  
  // Registration Details
  status: RegistrationStatus;
  registeredAt: Date;
  
  // Attendance
  attended: boolean;
  checkedInAt: Date | null;
  qrCode: string; // Unique QR code for check-in
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  event: Event;
  alumni: Alumni;
}

/**
 * SuccessStory - Alumni success story (Phase 2)
 */
export interface SuccessStory {
  id: string; // UUID
  alumniId: string; // FK to Alumni
  
  // Story Details
  title: string;
  content: string; // Rich text
  category: string; // Career, Entrepreneurship, Social Impact, etc.
  
  // Media
  imageUrl: string | null;
  videoUrl: string | null;
  
  // Moderation
  isApproved: boolean;
  isFeatured: boolean;
  approvedBy: string | null; // FK to User (admin)
  approvedAt: Date | null;
  
  // Engagement
  viewCount: number;
  likeCount: number;
  
  // Publishing
  publishedAt: Date | null;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  alumni: Alumni;
}

/**
 * Connection - Alumni-to-alumni connection (Phase 2)
 */
export interface Connection {
  id: string; // UUID
  requesterId: string; // FK to Alumni
  recipientId: string; // FK to Alumni
  
  // Status
  status: ConnectionStatus;
  
  // Message
  requestMessage: string | null; // Optional message with request
  
  // Timestamps
  createdAt: Date;
  acceptedAt: Date | null;
  rejectedAt: Date | null;
  
  // Relations
  requester: Alumni;
  recipient: Alumni;
}

/**
 * Message - Direct message between users (Phase 2)
 */
export interface Message {
  id: string; // UUID
  senderId: string; // FK to User
  recipientId: string; // FK to User
  
  // Content
  content: string; // Text or rich text
  attachmentUrl: string | null;
  
  // Status
  isRead: boolean;
  readAt: Date | null;
  
  // Metadata
  sentAt: Date;
  
  // Relations
  sender: User;
  recipient: User;
}

/**
 * AuditLog - System audit log
 */
export interface AuditLog {
  id: string; // UUID
  userId: string | null; // FK to User (null for system events)
  
  // Event Details
  action: string; // e.g., "USER_LOGIN", "DONATION_CREATED"
  resource: string; // e.g., "User", "Donation"
  resourceId: string | null;
  
  // Request Context
  ipAddress: string;
  userAgent: string;
  
  // Additional Data
  metadata: Record<string, any>; // JSON object
  
  // Timestamp
  timestamp: Date;
  
  // Relations
  user?: User;
}

// ============================================================================
// DTOs (Data Transfer Objects)
// ============================================================================

/**
 * Registration DTO
 */
export interface RegisterDTO {
  email: string;
  password: string;
  role: UserRole;
  fullName: string;
  batchYear?: string;
  department?: string;
  companyName?: string; // For employers
}

/**
 * Login DTO
 */
export interface LoginDTO {
  email: string;
  password: string;
}

/**
 * Auth Tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number; // seconds
}

/**
 * Alumni Profile Update DTO
 */
export interface AlumniUpdateDTO {
  fullName?: string;
  currentCompany?: string;
  currentPosition?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  interests?: string[];
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    website?: string;
  };
  privacySettings?: {
    showEmail?: boolean;
    showPhone?: boolean;
    showLocation?: boolean;
    showCompany?: boolean;
  };
}

/**
 * Alumni Search Filters
 */
export interface AlumniSearchDTO {
  query?: string; // Full-text search
  batchYear?: string;
  department?: string;
  company?: string;
  location?: string;
  skills?: string[];
  isMentor?: boolean;
  page?: number;
  limit?: number;
  sortBy?: 'name' | 'batch' | 'company';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Job Post Create DTO
 */
export interface JobCreateDTO {
  title: string;
  description: string;
  location: string;
  jobType: JobType;
  experienceLevel: ExperienceLevel;
  salaryRange?: string;
  currency: string;
  requiredSkills: string[];
  requiredQualifications: string[];
  responsibilities: string[];
  applicationDeadline?: Date;
  externalApplicationUrl?: string;
  expiresAt: Date;
}

/**
 * Job Search Filters
 */
export interface JobSearchDTO {
  query?: string;
  location?: string;
  jobType?: JobType;
  experienceLevel?: ExperienceLevel;
  skills?: string[];
  page?: number;
  limit?: number;
  sortBy?: 'posted' | 'salary' | 'applications';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Job Application DTO
 */
export interface JobApplicationDTO {
  coverLetter?: string;
  resumeUrl: string;
}

/**
 * Donation Create DTO
 */
export interface DonationCreateDTO {
  amount: number;
  currency: string;
  purpose: string;
  message?: string;
  panNumber?: string; // For tax exemption
}

/**
 * Event Create DTO
 */
export interface EventCreateDTO {
  title: string;
  description: string;
  eventType: EventType;
  startTime: Date;
  endTime: Date;
  timezone: string;
  location: string;
  venueDetails?: string;
  meetingLink?: string;
  maxAttendees?: number;
  registrationDeadline?: Date;
  bannerUrl?: string;
}

/**
 * Paginated Result
 */
export interface PaginatedResult<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * API Response
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    timestamp: Date;
    requestId: string;
  };
}
