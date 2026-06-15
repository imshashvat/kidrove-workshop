import { body } from 'express-validator';

/**
 * Validation rules for POST /api/enquiry
 * Supports both the legacy `name` field and the new `parentName`/`childName` fields.
 */
export const enquiryValidationRules = [
  // Parent name (accept either `name` or `parentName`)
  body(['name', 'parentName'])
    .optional({ checkFalsy: false })
    .trim()
    .custom((value, { req }) => {
      const n = req.body?.parentName || req.body?.name;
      if (!n || n.trim().length < 2) {
        throw new Error('Parent / guardian name is required (min 2 characters)');
      }
      return true;
    }),

  body('email')
    .trim()
    .notEmpty().withMessage('Email address is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail()
    .isLength({ max: 100 }).withMessage('Email is too long'),

  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[6-9]\d{9}$/).withMessage('Enter a valid 10-digit Indian mobile number (starts with 6–9)'),

  body('childAge')
    .optional({ nullable: true, checkFalsy: true })
    .isInt({ min: 5, max: 18 }).withMessage('Child age must be between 5 and 18'),

  body('childName')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 60 }).withMessage("Child's name must be between 2 and 60 characters"),

  body('city')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('City name must be between 2 and 50 characters'),

  body('heardFrom')
    .optional({ checkFalsy: true })
    .isIn(['instagram', 'facebook', 'google', 'friend', 'school', 'youtube', 'other', ''])
    .withMessage('Invalid source value'),
];
