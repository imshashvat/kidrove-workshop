import { Router } from 'express';
import { createEnquiry, healthCheck, listEnquiries } from '../controllers/enquiryController';
import { enquiryValidationRules } from '../middleware/validate';

const router = Router();

/**
 * POST /api/enquiry
 * Submit a workshop enrollment enquiry.
 * Validates input, checks for duplicates, saves to MongoDB.
 */
router.post('/', enquiryValidationRules, createEnquiry);

/**
 * GET /api/enquiry/health
 * Lightweight health check for the enquiry service.
 */
router.get('/health', healthCheck);

/**
 * GET /api/enquiry/list
 * Admin endpoint — returns all enrollments for the current workshop.
 * Protected by X-Admin-Key header in production.
 */
router.get('/list', listEnquiries);

export default router;
