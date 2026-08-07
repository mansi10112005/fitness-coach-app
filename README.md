# FitCoach — Full Stack Fitness Coaching Platform

A production-style, multi-role fitness coaching web application built entirely from scratch. FitCoach connects Admins, Coaches, and Clients on one platform — coaches build and assign personalized workout and meal plans, clients track their progress, and admins manage the entire operation.

**🔗 Live Demo:** https://fitness-coach-app-iign-mauve.vercel.app/

## Features

### 🔐 Authentication & Security
- JWT-based authentication with role-based access control (Admin / Coach / Client)
- Password hashing with bcrypt
- Email-based forgot/reset password flow
- Protected routes on both frontend and backend

### 🛠️ Admin Dashboard
- Revenue and growth analytics with charts
- Coach approval workflow
- Client-coach assignment management
- Membership plan CRUD
- Payment ledger

### 💪 Coach Dashboard
- Custom workout & meal plan builder
- Assign plans to specific clients
- Client roster and detail views
- Appointment scheduling
- Real-time-feeling chat with clients (polling-based)

### 📈 Client Dashboard
- View assigned workout & meal plans in full detail
- Progress tracking with auto-calculated BMI and historical charts
- Appointment booking with assigned coach
- Chat with coach

### 🎨 Public Landing Page
- Responsive, animated marketing site
- Interactive BMI calculator
- Membership plans, testimonials, FAQ, and more

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, Recharts, Lucide Icons
**Backend:** Node.js, Express, JWT, bcrypt, Nodemailer
**Database:** MySQL (16 normalized tables with full relational integrity)
**Deployment:** Vercel (frontend) · Render (backend) · Aiven (MySQL)

## Architecture

```
fitness-coach-app/
├── backend/          # Express REST API, MVC structure
│   └── src/
│       ├── config/       # Database connection
│       ├── controllers/  # Business logic
│       ├── middleware/   # Auth & role verification
│       ├── models/       # Data access layer
│       └── routes/       # API route definitions
└── frontend/         # React + Vite SPA
    └── src/
        ├── components/   # Reusable UI components
        ├── pages/        # Route-level pages (admin/coach/client)
        ├── layouts/      # Shared dashboard layout
        ├── context/      # Auth state management
        └── services/     # API call layer
```

## Getting Started Locally

### Prerequisites
- Node.js (LTS)
- MySQL Server

### Setup

```bash
# Clone the repo
git clone https://github.com/mansi10112005/fitness-coach-app.git
cd fitness-coach-app

# Backend setup
cd backend
npm install
cp .env.example .env   # then fill in your local values
npm run dev

# Frontend setup (in a new terminal)
cd frontend
npm install
npm run dev
```

Import the database schema (see `/backend` for SQL setup — or contact for the full schema file).

## What I Learned Building This

This project took me from zero full-stack experience to a fully deployed, three-role production application. Beyond the code itself, I got hands-on experience with:
- Designing a normalized relational database from a feature spec
- Debugging real production issues: SQL edge cases (`ONLY_FULL_GROUP_BY`), case-sensitivity bugs that only surface on Linux deployment servers, CORS configuration, and secret management
- Full deployment pipeline across three separate cloud services
- Role-based authorization enforced at both the API and UI level

## License

This project is for portfolio/educational purposes.
