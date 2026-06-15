# 🤖 AI & Robotics Summer Workshop — Kidrove

A fully responsive, production-grade workshop landing page built for **Kidrove**, India's platform for children's tech education. This submission covers the complete stack: React + TypeScript frontend, Express + TypeScript backend, and optional MongoDB Atlas integration.

---

## 📸 Project Screenshots

### 🖥️ Desktop UI & Hero Preview
![Hero Section Preview](./docs/images/hero_preview.webp)

### 🎁 Premium Gift Card Section
![Gift Card](./docs/images/gift_card.png)

### 📬 Framed Stay Updated Newsletter
![Stay Updated](./docs/images/stay_updated.png)

### 📋 Registration & Enquiry Form
![Registration Form](./docs/images/registration_form.png)

### ✍️ Filled Registration Details
![Filled Form](./docs/images/filled_form.png)

---

## 🚀 Live Demo

| Service | URL |
|---------|-----|
| Frontend | [Live Site](https://kidrove-workshop-phi.vercel.app/) |
| Backend API | [API endpoint](https://kidrove-backend-production.up.railway.app) |

---

## 🏗️ Architecture

```
kidrove-workshop/
├── client/                    # React 18 + TypeScript + Tailwind CSS v4 + Vite
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx           # Sticky glassmorphism navbar
│   │   │   ├── HeroSection.tsx      # Hero with gradient, floating icons, code card
│   │   │   ├── WorkshopDetails.tsx  # 6-card info grid + early bird CTA
│   │   │   ├── LearningOutcomes.tsx # 6 outcomes + stats row
│   │   │   ├── FAQ.tsx              # Smooth accordion (one open at a time)
│   │   │   ├── RegistrationForm.tsx # Hook Form + Zod + loading/success/error states
│   │   │   └── Footer.tsx           # Full footer with social links
│   │   ├── hooks/
│   │   │   └── useEnquiry.ts        # API call abstraction with state management
│   │   └── lib/
│   │       └── validators.ts        # Zod schemas (shared validation logic)
│   └── vite.config.ts               # Vite + Tailwind v4 + API proxy
│
├── server/                    # Express.js + TypeScript API
│   └── src/
│       ├── models/
│       │   └── Enquiry.ts           # Mongoose model with indexes
│       ├── middleware/
│       │   └── validate.ts          # express-validator rules
│       ├── controllers/
│       │   └── enquiryController.ts # POST /api/enquiry controller
│       ├── routes/
│       │   └── enquiry.ts           # Express router
│       └── index.ts                 # Server entry: helmet, cors, rate-limit, MongoDB
│
├── .gitignore
├── package.json                     # Root scripts
└── README.md
```

---

## ✨ Features

### Frontend
- **React 18 + TypeScript** — full type safety
- **Tailwind CSS v4** — utility-first styling with custom design tokens
- **react-hook-form + Zod** — client-side validation with real-time field errors
- **Loading / Success / Error states** — full form UX lifecycle
- **Smooth accordion FAQ** — CSS max-height transitions
- **Sticky glassmorphism navbar** — backdrop-blur, scroll-aware
- **Fully responsive** — mobile-first, works on all screen sizes
- **SEO optimised** — meta tags, OG tags, JSON-LD Course schema
- **Micro-animations** — fade-up entries, floating icons, hover effects

### Backend
- **Express.js + TypeScript** — typed request/response
- **POST /api/enquiry** — validated, sanitised, persisted
- **express-validator** — server-side validation (mirrors Zod rules)
- **Duplicate detection** — prevents same email re-registering
- **MongoDB Atlas** — Mongoose ODM with indexes and timestamps
- **Helmet** — security headers
- **CORS** — origin-whitelist per environment
- **Rate limiting** — 100 req/15min global, 5 enquiries/hour per IP
- **Graceful DB fallback** — works without MongoDB URI in development

---

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ 
- npm 9+

### 1. Clone & Install

```bash
# Install frontend dependencies
cd client && npm install

# Install backend dependencies
cd ../server && npm install
```

### 2. Configure Environment

```bash
# Copy env template
cp server/.env.example server/.env

# Edit server/.env — add your MongoDB URI (optional for dev)
```

### 3. Run Development Servers

**Terminal 1 — Frontend (http://localhost:5173)**
```bash
cd client
npm run dev
```

**Terminal 2 — Backend (http://localhost:5000)**
```bash
cd server
npm run dev
```

The Vite dev server proxies `/api/*` requests to `http://localhost:5000`, so no CORS issues locally.

---

## 🧪 API Reference

### POST /api/enquiry

**Request Body:**
```json
{
  "name": "Aarav Sharma",
  "email": "parent@example.com",
  "phone": "9876543210",
  "childAge": "10"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Enquiry received! Our team will contact you within 24 hours.",
  "id": "6649abc..."
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "phone", "msg": "Enter a valid 10-digit Indian mobile number" }
  ]
}
```

**Duplicate (409):**
```json
{
  "success": false,
  "message": "An enquiry with this email already exists for this workshop."
}
```

### GET /api/health

Returns server + DB status.

---

## 🚀 Deployment

### Frontend → Vercel

1. Push to GitHub
2. Import repo in [Vercel](https://vercel.com)
3. Set **Root Directory** to `client`
4. Add environment variable: `VITE_API_URL=https://kidrove-backend-production.up.railway.app`
5. Deploy!

### Backend → Railway

1. Create a new project on [Railway](https://railway.com) and deploy from your GitHub repo.
2. Go to settings and set **Root Directory** to `server`.
3. Add the following environment variables:
   - `MONGO_URI` — your MongoDB Atlas connection string
   - `FRONTEND_URL` — your Vercel frontend URL (`https://kidrove-workshop-phi.vercel.app`)
   - `NODE_ENV=production`
4. Railway will automatically build and deploy.

### Database → MongoDB Atlas

1. Create a free [MongoDB Atlas](https://cloud.mongodb.com) cluster (M0 free tier)
2. Create a database user
3. Whitelist `0.0.0.0/0` (for Railway dynamic IPs)
4. Copy the connection string to your Railway environment variables

---

## 📝 Developer Note

I built this full-stack workshop landing page using **React 18**, **TypeScript**, and **Tailwind CSS v4** on the frontend, with an **Express.js API** backed by **MongoDB Atlas**. I closely matched Kidrove's visual language — bright purple/orange gradients, rounded cards, bold typography (Poppins), large emoji accents, and clean whitespace — while adding premium micro-animations and a fully accessible design.

Production-grade details include: Zod form validation mirrored by express-validator server-side, loading/error/success UI states, rate limiting (5 enquiries/hour per IP), CORS origin whitelisting, Helmet security headers, duplicate enquiry detection, and graceful MongoDB fallback for development.

**Given more time, I would add:**
1. **Admin dashboard** — view/export enquiries with filters and status management
2. **Email confirmations** — Nodemailer/Resend to parent + team on new enquiry
3. **Razorpay integration** — one-click payment flow directly on the page
4. **Analytics events** — GTM/Mixpanel on CTA clicks and form submissions
5. **Jest + Playwright** — unit tests for the controller and e2e form flow tests
6. **i18n** — Hindi/multilingual support for broader India reach

---

## ✅ Evaluation Checklist

| Criterion | Implementation |
|-----------|---------------|
| UI Design & Responsiveness | Tailwind responsive grid, mobile-first, glassmorphism navbar |
| React Component Structure | 7 focused components + custom hook + lib validators |
| Code Quality | TypeScript strict mode, consistent naming, full comments |
| API Implementation | POST /api/enquiry with validation, MongoDB, rate limiting |
| Attention to Detail | Duplicate check, +91 phone prefix, trust badges, JSON-LD |
| **Bonus: TypeScript** | ✅ Full coverage on client + server |
| **Bonus: Tailwind CSS** | ✅ v4 with custom design tokens |
| **Bonus: Form validation** | ✅ Zod + react-hook-form + express-validator |
| **Bonus: Loading states** | ✅ Spinner, success card, error messages |
