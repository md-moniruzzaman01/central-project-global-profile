import { Types } from 'mongoose';

/* -------------------- Sub Types -------------------- */

export interface IReview {
  reviewerId: Types.ObjectId;
  comment: string;
  rating: number;
  createdAt?: Date;
}

export interface IServiceRecord {
  serviceId: Types.ObjectId;
  serviceType: string; // courier, repair, loan, etc.
  details?: string;
  amount?: number;
  status?: 'active' | 'completed' | 'pending' | 'cancelled';
  date?: Date;
}

export interface ICertificate {
  title: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  fileUrl?: string;
}

export interface ILoginHistory {
  loginAt: Date;
  logoutAt?: Date;
  ipAddress?: string;
  device?: string;
  location?: string;
}

export interface IWorkingHours {
  start: string; // "09:00"
  end: string;   // "17:00"
}

export interface IBankAccount {
  bankName?: string;
  accountNumber?: string;
  branch?: string;
}

export interface ISalaryInfo {
  baseSalary?: number;
  bonuses?: number;
  deductions?: number;
  currency?: string;
}

export interface IEmergencyContact {
  name?: string;
  phone?: string;
  relation?: string;
}

export interface IDocument {
  title: string;
  url: string;
  category?: 'resume' | 'resign_letter' | 'nid' | 'certificate' | 'other';
  uploadedAt?: Date;
}

/* -------------------- Employee Details -------------------- */
export interface IEmployeeDetails {
  profileImage?: string;
  coverImage?: string;
  resumeUrl?: string;
  resignLetterUrl?: string;
  nidFrontUrl?: string;
  nidBackUrl?: string;
  additionalDocs?: IDocument[];

  nid?: string;
  position?: string;
  department?: string;
  joinDate?: Date;
  resignDate?: Date;
  status?: 'active' | 'resigned' | 'terminated' | 'on_leave';

  emergencyContact?: IEmergencyContact;
  bankAccount?: IBankAccount;
  salaryInfo?: ISalaryInfo;

  score?: number;
  certificates?: ICertificate[];
  reviews?: IReview[];

  workingDays?: string[];
  workingHours?: IWorkingHours;

  totalLogins?: number;
  lastLoginAt?: Date;
  lastLogoutAt?: Date;
  currentStatus?: 'online' | 'offline';

  deviceInfo?: {
    lastDevice?: string;
    lastIP?: string;
  };

  loginHistory?: ILoginHistory[];
}

/* -------------------- Customer / Partner / Principal -------------------- */
export interface ICustomerDetails {
  customerType?: 'student' | 'partner' | 'principal';
  companyName?: string;
  contactPerson?: string;
  companyAddress?: string;
  taxNumber?: string;
  billingCycle?: 'monthly' | 'on-demand';
  creditLimit?: number;
  paymentTerms?: string;
  servicesTaken?: IServiceRecord[];
}

/* -------------------- Admin Details -------------------- */
export interface IAdminDetails {
  accessLevel?: 'super' | 'manager' | 'limited';
  permissions?: string[];
  notes?: string;
}

/* -------------------- Main GlobalProfile Interface -------------------- */
export interface IGlobalProfile {
  userId: string;
  fingerId?: string;

  name: string;
  email: string;
  phone: string;

  gender?: 'Male' | 'Female' | 'Others';
  dateOfBirth?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

  role: 'admin' | 'employee' | 'student' | 'partner' | 'principal';

  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };

  employeeDetails?: IEmployeeDetails;
  customerDetails?: ICustomerDetails;
  adminDetails?: IAdminDetails;

  createdAt?: Date;
  updatedAt?: Date;
}
