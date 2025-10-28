import { Schema, model, Document, Model, Types } from 'mongoose';
import {
  IGlobalProfile,
  IReview,
  ICertificate,
  IServiceRecord,
  ILoginHistory,
  IWorkingHours,
} from './globalProfile.interface';

/* -------------------- Type-safe Document -------------------- */
export type GlobalProfileDocument = IGlobalProfile & Document;

/* -------------------- Sub Schemas -------------------- */
const ReviewSchema = new Schema<IReview>(
  {
    reviewerId: { type: Schema.Types.ObjectId, ref: 'GlobalProfile', required: true },
    comment: { type: String, required: true },
    rating: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const CertificateSchema = new Schema<ICertificate>(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: { type: Date, required: true },
    expiryDate: Date,
    fileUrl: String,
  },
  { _id: false }
);

const ServiceRecordSchema = new Schema<IServiceRecord>(
  {
    serviceId: { type: Schema.Types.ObjectId, required: true },
    serviceType: { type: String, required: true },
    details: String,
    amount: Number,
    status: { type: String, enum: ['active', 'completed', 'pending', 'cancelled'] },
    date: Date,
  },
  { _id: false }
);

const LoginHistorySchema = new Schema<ILoginHistory>(
  {
    loginAt: { type: Date, default: Date.now },
    logoutAt: Date,
    ipAddress: String,
    device: String,
    location: String,
  },
  { _id: false }
);

const WorkingHoursSchema = new Schema<IWorkingHours>(
  {
    start: { type: String, required: true },
    end: { type: String, required: true },
  },
  { _id: false }
);

/* -------------------- Main Schema -------------------- */
const GlobalProfileSchema = new Schema<GlobalProfileDocument>(
  {
    userId: { type: String, required: true },
    fingerId: { type: String, unique: true, sparse: true },

    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, required: true },

    gender: { type: String, enum: ['Male', 'Female', 'Others'] },
    dateOfBirth: String,
    bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },

    role: {
      type: String,
      enum: ['admin', 'employee', 'student', 'partner', 'principal'],
      required: true,
    },

    address: {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
    },

    employeeDetails: {
      profileImage: String,
      coverImage: String,
      resumeUrl: String,
      resignLetterUrl: String,
      nidFrontUrl: String,
      nidBackUrl: String,
      additionalDocs: [
        { title: String, url: String, uploadedAt: { type: Date, default: Date.now } },
      ],

      nid: String,
      position: String,
      department: String,
      joinDate: Date,
      resignDate: Date,
      status: { type: String, enum: ['active', 'resigned', 'terminated', 'on_leave'], default: 'active' },
      emergencyContact: { name: String, phone: String, relation: String },
      bankAccount: { bankName: String, accountNumber: String, branch: String },
      salaryInfo: { baseSalary: Number, bonuses: Number, deductions: Number, currency: { type: String, default: 'BDT' } },

      score: { type: Number, default: 0 },
      certificates: [CertificateSchema],
      reviews: [ReviewSchema],
      workingDays: [String],
      workingHours: WorkingHoursSchema,

      totalLogins: { type: Number, default: 0 },
      lastLoginAt: Date,
      lastLogoutAt: Date,
      currentStatus: { type: String, enum: ['online', 'offline'], default: 'offline' },
      deviceInfo: { lastDevice: String, lastIP: String },
      loginHistory: [LoginHistorySchema],
    },

    customerDetails: {
      customerType: { type: String, enum: ['walk-in', 'partner', 'principal'] },
      companyName: String,
      contactPerson: String,
      companyAddress: String,
      taxNumber: String,
      billingCycle: { type: String, enum: ['monthly', 'on-demand'] },
      creditLimit: Number,
      paymentTerms: String,
      servicesTaken: [ServiceRecordSchema],
    },

    adminDetails: {
      accessLevel: { type: String, enum: ['super', 'manager', 'limited'] },
      permissions: [String],
      notes: String,
    },
  },
  { timestamps: true }
);

/* -------------------- Hooks -------------------- */
GlobalProfileSchema.pre('save', function (next) {
  const self = this as GlobalProfileDocument;
  if (self.employeeDetails?.loginHistory && self.employeeDetails.loginHistory.length > 10) {
    self.employeeDetails.loginHistory = self.employeeDetails.loginHistory.slice(-10);
  }
  next();
});

/* -------------------- Export Model -------------------- */
export const GlobalProfile: Model<GlobalProfileDocument> = model<GlobalProfileDocument>(
  'GlobalProfile',
  GlobalProfileSchema
);
