# RupeeValcore Web Platform

Premium Financial Literacy and AI Education Platform for Schools, Colleges, Corporates and Individuals.

---

## Overview

RupeeValcore is an education-first platform focused on improving financial awareness through structured learning experiences.

The platform serves:
- Schools
- Colleges
- Corporates
- Working Professionals
- Families
- Individual Learners

The platform also contains a dedicated AI Education division operating independently from Financial Literacy.

---

## Core Principles

**Education First.**  
**No Products.**  
**No Commissions.**  

The platform focuses exclusively on education and awareness and does not provide:
- investment advice
- stock recommendations
- mutual fund recommendations
- portfolio management services
- financial planning services

---

## Features

- **Premium 3D Hero Experience**: Engaging landing pages with custom 3D visuals.
- **Dark and Light Theme Support**: Full system-level and manual theme switching.
- **Contextual Audience Pages**: Tailored content for Schools, Colleges, Corporates, and Individuals.
- **Glassmorphism Design System**: Modern, Apple-like aesthetic with layered depth and blurs.
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop devices.
- **SEO Optimized**: Advanced metadata, structured JSON-LD schema, and semantic HTML.
- **AEO Optimized**: Designed for AI Engine Optimization.
- **Accessibility Compliant**: Keyboard navigation, ARIA labels, and contrast compliance.
- **Google Forms Lead Capture**: Automated data collection (upcoming integration).
- **Google Sheets CRM**: Lead management system (upcoming integration).
- **Gmail Automation**: Automated email workflows.
- **PDF Delivery Workflow**: Secure asset downloads and tracking.

---

## Technology Stack

**Frontend:**
- Next.js 15
- TypeScript
- Tailwind CSS v4
- Framer Motion
- React Three Fiber

**Backend:**
- Google Forms
- Google Sheets
- Google Apps Script
- Gmail

**Infrastructure:**
- Vercel
- Cloudflare

---

## Audience Pages

**Finance Division:**
- Schools
- Colleges
- Corporate Financial Wellness
- Individual Learning

**AI Division:**
- AI Schools
- AI Colleges
- AI Resources

---

## Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

---

## Production Build

```bash
# Build the optimized production bundle
npm run build

# Start the production server
npm run start
```

---

## Deployment

Production deployment target:
- **Vercel**: Next.js hosting and edge functions.
- **Cloudflare CDN**: DNS and caching layer.

---

## Repository Structure

- `/app`: The core Next.js App Router application.
  - `/src/app`: Page routes and layouts.
  - `/src/components`: Reusable UI components.
    - `/ui`: Atomic UI components (buttons, dialogs, form elements).
    - `/sections`: Page-level structural sections.
    - `/audience`: Specific components for the 4 primary audiences.
  - `/src/lib`: Utilities and configuration.
- `/docs`: Internal documentation, design systems, and strategy files.
- `/public`: Static assets, 3D icons, and downloadable resources.

---

## Future Roadmap

- Google Forms Automation
- Google Sheets CRM
- Proposal Email Automation
- LMS Platform
- Student Portal
- Certification System

---

## License

**Private Proprietary Software**

Copyright © RupeeValcore

All Rights Reserved.

---

## Careers Application System

### Overview
RupeeValcore includes an online recruitment workflow on `/careers` supporting direct resume transmission to the recruitment inbox via email attachment with **zero permanent cloud file storage**.

### Form Fields
- **Full Name**: Candidate's full name (Required)
- **Email**: Valid contact email (Required)
- **Phone / WhatsApp**: Direct phone or WhatsApp number (Required)
- **Role**: Target position — `Finance Trainer` or `Finance / Financial Literacy Intern` (Required)
- **Education**: Relevant academic qualifications, e.g. B.Com, MBA, NISM (Required)
- **Experience**: Background level — `Fresher`, `0–1 year`, `1–2 years`, `Other relevant experience` (Required)
- **Location**: Current city or region (Required)
- **Short Introduction**: Candidate statement and passion for financial literacy (Optional)
- **Resume**: Authentic document attachment (Required)

### Supported Formats & Limits
- **Allowed Formats**: PDF (`.pdf`), Microsoft Word (`.doc`, `.docx`)
- **Maximum File Size**: 10 MB
- **Security Check**: Binary magic-bytes validation ensures file contents match authentic PDF or Word document headers; executables, scripts, and archives are strictly rejected.

### Email Transmission Architecture
1. Candidate submits form on `/careers`.
2. Request dispatched to `POST /api/careers` as `multipart/form-data`.
3. Server validates fields, enforces rate limits, validates magic bytes, and sanitizes attachment filename.
4. File is converted to an in-memory Base64 buffer (zero disk writes).
5. Transmitted via **Resend** to `CONTACT_EMAIL` (`contactrupeevalcore@gmail.com`) with the resume attached.
6. Temporary buffer is immediately garbage collected.

### Required Environment Variables
```env
# Official destination inbox
CONTACT_EMAIL=contactrupeevalcore@gmail.com
CAREERS_TO_EMAIL=contactrupeevalcore@gmail.com

# Sender identity
CAREERS_FROM_EMAIL=RupeeValcore Careers <onboarding@resend.dev>

# Resend API Key (for email delivery)
RESEND_API_KEY=
```

### Security & Privacy Model
- **Zero Permanent Storage**: Resumes are never written to `public/`, S3, Cloudinary, or any database.
- **In-Memory Only**: Data exists only transiently in a memory buffer during API processing.
- **Anti-Spam & Rate Limiting**: Sliding-window IP rate limiting (10 requests per 10 mins) + hidden honeypot field.
- **Sanitized Filenames**: Attachment filenames are stripped of non-alphanumeric characters, directory traversal characters, and null bytes.
- **Alternative Channels**: Direct WhatsApp application and Email application links are preserved for candidate flexibility.
