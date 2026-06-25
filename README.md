# Pool Party Event Booking System
**The Grand Heritage Resort, Agra**

A complete production-ready event booking system built with React, TypeScript, Tailwind CSS, Supabase, and Netlify Functions.

## Features
- **Luxury Landing Page**: High-converting, premium aesthetic (Black, Gold, White) with smooth animations.
- **Razorpay Integration**: Dynamic pricing based on package selection.
- **Supabase Database**: Real-time database to store all bookings and track check-ins.
- **Google Sheets Integration**: Automatically appends new bookings to a Google Sheet.
- **Digital Tickets**: Auto-generates a digital ticket with a unique ID and QR code.
- **WhatsApp & Email Automation**: Integrates with AiSensy and Resend to send confirmation messages automatically.
- **Admin Dashboard**: View, filter, search, and export all bookings to CSV (`/admin`).
- **Staff Check-in**: QR code scanner for staff to verify tickets and mark attendees as checked in (`/staff`).

## Deployment Instructions (Netlify)

This project is configured to deploy seamlessly on Netlify.

1. Create a new site on Netlify and connect your repository.
2. The build settings should automatically be detected from `netlify.toml` (`npm run build` / `dist`).
3. Set the following Environment Variables in your Netlify Site Settings:

### Environment Variables

**Frontend (Vite):**
- `VITE_RAZORPAY_KEY_ID`: Your Razorpay Key ID (starts with `rzp_test_` or `rzp_live_`).
- `VITE_SUPABASE_URL`: Your Supabase Project URL.
- `VITE_SUPABASE_ANON_KEY`: Your Supabase Project Anon Key.

**Backend (Netlify Functions):**
- `RAZORPAY_KEY_SECRET`: Your Razorpay Key Secret.
- `SUPABASE_SERVICE_KEY`: Your Supabase Service Role Key (for admin access to database).
- `GOOGLE_CLIENT_EMAIL`: The client email from your Google Cloud Service Account JSON.
- `GOOGLE_PRIVATE_KEY`: The private key from your Google Cloud Service Account JSON (ensure `\n` characters are intact).
- `GOOGLE_SHEET_ID`: The ID of your target Google Sheet (from the URL: `docs.google.com/spreadsheets/d/[THIS_ID]/edit`).
- `RESEND_API_KEY`: Your Resend Email API Key.
- `AISENSY_API_KEY`: Your AiSensy WhatsApp API Key.

## Supabase Schema setup

Create a table named `bookings` with the following columns:
- `id` (uuid, primary key)
- `ticket_id` (text, unique)
- `full_name` (text)
- `mobile_number` (text)
- `email_address` (text)
- `aadhar_number` (text)
- `package_type` (text)
- `amount` (numeric)
- `payment_id` (text)
- `order_id` (text)
- `payment_status` (text)
- `check_in_status` (boolean, default: false)
- `created_at` (timestamp with time zone, default: now())

## Local Development

```bash
npm install
npm run dev
```

To run Netlify functions locally:
```bash
npm install -g netlify-cli
netlify dev
```
