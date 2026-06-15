import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Enquiry } from '../models/Enquiry';
import mongoose from 'mongoose';

/* ─────────────────────────────────────────────────────────────────────────────
 * POST /api/enquiry
 * Accept registration/enrollment form data, validate, save to MongoDB.
 * Falls back gracefully when MongoDB is not connected (dev mode).
 * ───────────────────────────────────────────────────────────────────────────*/
export const createEnquiry = async (req: Request, res: Response): Promise<void> => {
  // 1. Validate via express-validator middleware
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed. Please check the highlighted fields.',
      errors: errors.array().map((e) => ({
        field: (e as { path?: string }).path,
        message: e.msg,
      })),
    });
    return;
  }

  const {
    name,        // backwards-compat alias for parentName
    parentName,
    childName,
    email,
    phone,
    childAge,
    city,
    heardFrom,
  } = req.body as {
    name?: string;
    parentName?: string;
    childName?: string;
    email: string;
    phone: string;
    childAge?: string;
    city?: string;
    heardFrom?: string;
  };

  const resolvedParentName = parentName || name || '';
  const resolvedChildName  = childName  || '';

  // 2. MongoDB not connected → graceful fallback (dev convenience)
  if (mongoose.connection.readyState !== 1) {
    console.warn('[EnquiryController] MongoDB not connected — enquiry NOT persisted:',
      { parentName: resolvedParentName, email, phone });

    res.status(201).json({
      success: true,
      message: 'Enrollment received! Our team will WhatsApp you within 24 hours.',
      referenceId: `KDR-DEV-${Date.now().toString().slice(-6)}`,
      warning: 'Database not connected. Set MONGO_URI in server/.env to persist data.',
    });
    return;
  }

  try {
    // 3. Duplicate check — same email + same workshop
    const existing = await Enquiry.findOne({
      email: email.toLowerCase().trim(),
      workshopId: 'ai-robotics-summer-2026',
    });

    if (existing) {
      res.status(409).json({
        success: false,
        message: `An enrollment for this email already exists (Ref: ${existing.referenceId}). Our team will contact you soon!`,
      });
      return;
    }

    // 4. Save enrollment
    const enquiry = new Enquiry({
      parentName: resolvedParentName,
      childName:  resolvedChildName,
      email,
      phone,
      childAge: childAge || undefined,
      city:     city     || undefined,
      heardFrom: heardFrom || undefined,
      workshopId:   'ai-robotics-summer-2026',
      workshopName: 'AI & Robotics Summer Workshop',
      status: 'new',
    });

    const saved = await enquiry.save();

    console.log(`[EnquiryController] New enrollment saved — Ref: ${saved.referenceId} | Email: ${email}`);

    // 5. Success response
    res.status(201).json({
      success: true,
      message: 'Enrollment confirmed! Our team will WhatsApp you within 24 hours.',
      referenceId: saved.referenceId,
      id: saved._id,
    });
  } catch (error) {
    console.error('[EnquiryController] Error saving enquiry:', error);

    // Handle Mongoose validation errors
    if (error instanceof mongoose.Error.ValidationError) {
      const fieldErrors = Object.values(error.errors).map((e) => ({
        field: e.path,
        message: e.message,
      }));
      res.status(400).json({
        success: false,
        message: 'Validation error. Please check your input.',
        errors: fieldErrors,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again or contact us at hello@kidrove.com',
    });
  }
};

/* ─────────────────────────────────────────────────────────────────────────────
 * GET /api/enquiry/health
 * Lightweight health check for the enquiry service.
 * ───────────────────────────────────────────────────────────────────────────*/
export const healthCheck = (_req: Request, res: Response): void => {
  res.json({
    success: true,
    service: 'enquiry',
    mongoConnected: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString(),
  });
};

/* ─────────────────────────────────────────────────────────────────────────────
 * GET /api/enquiry/list
 * (Admin) List all enrollments — protected in production by ADMIN_KEY header.
 * ───────────────────────────────────────────────────────────────────────────*/
export const listEnquiries = async (req: Request, res: Response): Promise<void> => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY && process.env.NODE_ENV === 'production') {
    res.status(403).json({ success: false, message: 'Forbidden' });
    return;
  }

  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ success: false, message: 'Database not connected' });
    return;
  }

  try {
    const enquiries = await Enquiry.find({ workshopId: 'ai-robotics-summer-2026' })
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({
      success: true,
      count: enquiries.length,
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not fetch enrollments' });
  }
};
