import mongoose, { Document, Schema } from 'mongoose';

export interface IEnquiry extends Document {
  parentName: string;
  childName:  string;
  email:      string;
  phone:      string;
  childAge?:  string;
  city?:      string;
  heardFrom?: string;
  workshopId: string;
  workshopName: string;
  status:     'new' | 'contacted' | 'enrolled' | 'cancelled';
  referenceId: string;
  createdAt:  Date;
  updatedAt:  Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    parentName: {
      type: String,
      required: [true, 'Parent name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [60, 'Name is too long'],
    },
    childName: {
      type: String,
      required: [true, "Child's name is required"],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [60, 'Name is too long'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'],
    },
    childAge: {
      type: String,
      required: false,
    },
    city: {
      type: String,
      trim: true,
      required: false,
    },
    heardFrom: {
      type: String,
      required: false,
    },
    workshopId: {
      type: String,
      default: 'ai-robotics-summer-2026',
      index: true,
    },
    workshopName: {
      type: String,
      default: 'AI & Robotics Summer Workshop',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled', 'cancelled'],
      default: 'new',
    },
    referenceId: {
      type: String,
      unique: true,
      default: () => `KDR-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Compound index — prevent duplicate enrolment (same email + workshop)
EnquirySchema.index({ email: 1, workshopId: 1 });

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
