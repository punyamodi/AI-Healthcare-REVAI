<div align="center">
  <br />
    <a href="https://youtu.be/lEflo_sc82g?feature=shared" target="_blank">
      <img src="https://github.com/adrianhajdin/healthcare/assets/151519281/a7dd73b6-93de-484d-84e0-e7f4e299167b" alt="Project Banner">
    </a>
  <br />

  <div>
    <img src="https://img.shields.io/badge/-Next_JS-black?style=for-the-badge&logoColor=white&logo=nextdotjs&color=000000" alt="nextdotjs" />
    <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6" alt="typescript" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4" alt="tailwindcss" />
    <img src="https://img.shields.io/badge/-Appwrite-black?style=for-the-badge&logoColor=white&logo=appwrite&color=FD366E" alt="appwrite" />
  </div>

  <h3 align="center">CarePulse — Healthcare Patient Management System</h3>

</div>

## Overview

CarePulse is a full-stack healthcare patient management platform that streamlines patient registration, appointment scheduling, and clinical administration. Patients can register, provide detailed medical history, and request appointments. Doctors and administrators manage the appointment pipeline through a secure admin dashboard protected by OTP passkey authentication.

## Screenshots

![Patient Registration](https://github.com/user-attachments/assets/be32769d-096b-4e89-9baf-ddb61891039a)
![Appointment Booking](https://github.com/user-attachments/assets/609759e1-079c-4572-b4ba-8a46417aa09b)
![Admin Dashboard](https://github.com/user-attachments/assets/002e826b-2a96-4728-a831-35f51b22bd98)
![Appointment Success](https://github.com/user-attachments/assets/f86542c8-65ec-4f6b-b8e4-8de3e9c98fe7)

## System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        CarePulse                             │
│                    Next.js 14 (App Router)                   │
├─────────────────────┬────────────────────────────────────────┤
│    Patient Flow     │         Admin Flow                     │
│                     │                                        │
│  / (onboarding)     │  /admin (OTP protected)                │
│  /register          │    - Stats dashboard                   │
│  /new-appointment   │    - Appointment table                  │
│  /appointments      │    - Schedule / Cancel actions         │
│  /success           │                                        │
├─────────────────────┴────────────────────────────────────────┤
│                    Server Actions                             │
│   patient.actions.ts      appointment.actions.ts             │
├──────────────────────────────────────────────────────────────┤
│                      Appwrite Cloud                          │
│   Users  │  Databases  │  Storage  │  Messaging (SMS)        │
└──────────────────────────────────────────────────────────────┘
```

## Features

- **Patient Onboarding** — Name, email, and phone capture with international phone input
- **Detailed Registration** — Medical history, insurance, allergies, medications, emergency contacts, and identification document upload
- **Appointment Booking** — Select a physician, schedule a date and time, provide a reason
- **Appointment History** — Patients can view all their past and upcoming appointments
- **Admin Dashboard** — Live stats for scheduled, pending, and cancelled appointments with paginated, searchable table
- **Appointment Management** — Admins can schedule or cancel appointments with a confirmation modal
- **SMS Notifications** — Twilio-powered SMS sent to patients upon appointment confirmation or cancellation
- **Passkey Auth** — OTP-based admin access gated by a 6-digit encrypted passkey
- **Toast Notifications** — Real-time feedback on all form actions via sonner
- **Error Monitoring** — Sentry integration for production error tracking

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router, Server Actions) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Backend | Appwrite (DB, Storage, Users, Messaging) |
| SMS | Twilio |
| Forms | React Hook Form + Zod |
| Tables | TanStack Table v8 |
| Notifications | Sonner |
| Monitoring | Sentry |

## Getting Started

### Prerequisites

- Node.js 18+
- An [Appwrite Cloud](https://appwrite.io) account
- A [Twilio](https://twilio.com) account (optional, for SMS)

### Appwrite Setup

1. Create a new project in Appwrite Cloud
2. Create a database with three collections: `patients`, `doctors`, and `appointments`
3. Configure collection attributes to match the type definitions in `types/appwrite.types.ts`
4. Create a storage bucket for identification documents
5. Copy the project ID, API key, database ID, and collection IDs

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_ENDPOINT=https://cloud.appwrite.io/v1
PROJECT_ID=your_project_id
API_KEY=your_api_key
DATABASE_ID=your_database_id
PATIENT_COLLECTION_ID=your_patient_collection_id
DOCTOR_COLLECTION_ID=your_doctor_collection_id
APPOINTMENT_COLLECTION_ID=your_appointment_collection_id
NEXT_PUBLIC_BUCKET_ID=your_bucket_id
NEXT_PUBLIC_ADMIN_PASSKEY=123456
```

### Installation

```bash
git clone https://github.com/punyamodi/AI-Healthcare-REVAI.git
cd AI-Healthcare-REVAI
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
├── app/
│   ├── admin/                    # Admin dashboard
│   ├── patients/[userId]/
│   │   ├── register/             # Detailed patient registration
│   │   ├── new-appointment/      # Appointment booking + success
│   │   └── appointments/         # Appointment history
│   └── page.tsx                  # Patient onboarding
├── components/
│   ├── forms/                    # PatientForm, RegisterForm, AppointmentForm
│   ├── table/                    # DataTable with search + columns
│   ├── ui/                       # shadcn/ui primitives
│   └── ...                       # Shared components
├── lib/
│   ├── actions/                  # Server actions (patient, appointment)
│   ├── appwrite.config.ts        # Appwrite client setup
│   ├── utils.ts                  # Utility functions
│   └── validation.ts             # Zod schemas
├── constants/                    # Doctors, identification types, status icons
└── types/                        # TypeScript type declarations
```

## Admin Access

Navigate to `/?admin=true` and enter the passkey defined in `NEXT_PUBLIC_ADMIN_PASSKEY`. The default for local development is `123456`.

## Legacy Code

The original codebase is preserved on the [`legacy`](https://github.com/punyamodi/AI-Healthcare-REVAI/tree/legacy) branch.
