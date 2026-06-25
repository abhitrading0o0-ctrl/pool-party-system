# 🚀 Complete Beginner's Setup Guide

Welcome to your new Pool Party Booking System! Since there are a few different services working together (Database, Payments, Emails, etc.), this guide will walk you through exactly what you need to do, step-by-step.

---

## Step 1: Set up Supabase (Your Database)
Supabase is where all your customer bookings and check-in statuses will be saved.

1. Go to [Supabase.com](https://supabase.com/) and create a free account.
2. Click **New Project**, give it a name (e.g., "Pool Party"), and create a strong database password. Wait a few minutes for it to set up.
3. On the left menu, click **Table Editor** -> **Create a new table**.
4. Name the table `bookings`.
5. **Add the following columns** exactly as typed:
   - `id` (Type: `uuid`, Default Value: `gen_random_uuid()`, Primary Key)
   - `ticket_id` (Type: `text`, untick 'is nullable', tick 'is unique')
   - `full_name` (Type: `text`)
   - `mobile_number` (Type: `text`)
   - `email_address` (Type: `text`)
   - `aadhar_number` (Type: `text`)
   - `package_type` (Type: `text`)
   - `amount` (Type: `numeric`)
   - `payment_id` (Type: `text`)
   - `order_id` (Type: `text`)
   - `payment_status` (Type: `text`)
   - `check_in_status` (Type: `boolean`, Default Value: `false`)
   - `created_at` (Type: `timestamp with time zone`, Default Value: `now()`)
6. Click **Save**.
7. Go to **Project Settings** (the gear icon at the bottom left) -> **API**.
8. **Save these two keys somewhere safe**:
   - Your `Project URL`
   - Your `anon` public key
   - Your `service_role` secret key

---

## Step 2: Set up Razorpay (Payments)
This is how you will collect money.

1. Go to [Razorpay.com](https://razorpay.com/) and create an account (or log in).
2. Go to **Settings** -> **API Keys**.
3. Generate new keys. Make sure you are in **Test Mode** for now.
4. **Save these two keys somewhere safe**:
   - `Key ID`
   - `Key Secret`
*(Note: Once you test everything and it works, you will flip the switch to "Live Mode", generate new keys, and update them).*

---

## Step 3: Set up Resend (Email Confirmations)
This sends the fallback email if WhatsApp fails or as a receipt.

1. Go to [Resend.com](https://resend.com/) and create a free account.
2. Go to **API Keys** on the left menu and click **Create API Key**.
3. Give it full access and **Save the API Key**.
4. *(Important: On the free tier, you can only send emails to the email address you registered with unless you verify your own domain name).*

---

## Step 4: Set up Google Sheets (Data Backup)
This will send booking data to a Google Sheet automatically.

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project.
3. Search for "Google Sheets API" in the top bar and click **Enable**.
4. Go to **Credentials** (on the left menu) -> **Create Credentials** -> **Service Account**.
5. Name it (e.g., "sheets-editor") and click Done.
6. Click on the Service Account you just created, go to the **Keys** tab -> **Add Key** -> **Create New Key** -> Choose **JSON**. It will download a file.
7. Open that JSON file. You will need the `client_email` and the `private_key` (the very long text starting with `-----BEGIN PRIVATE KEY-----`).
8. **Create your Google Sheet**: Create a blank Google sheet. Copy the email address from your `client_email` and "Share" your Google Sheet with that email (give it Editor access).
9. **Get the Sheet ID**: Look at the URL of your Google Sheet. It looks like `.../d/THIS_LONG_ID_HERE/edit`. Copy that ID.

---

## Step 5: Set up AiSensy (WhatsApp Automation)
1. Go to [AiSensy](https://aisensy.com/) and log in to your dashboard.
2. Go to **Manage** -> **API Keys** and copy your API Key.
3. You will need to create a **Template Message** in AiSensy named exactly `pool_party_booking_confirmation` with 3 variables (Ticket ID, Name, Package). Wait for Meta to approve it (usually takes a few minutes).

---

## Step 6: Deploy to Netlify (Going Live!)
Now we put it all together on the internet!

1. Go to [Netlify.com](https://www.netlify.com/) and sign up.
2. If you haven't already, push your code to a GitHub repository.
3. In Netlify, click **Add new site** -> **Import an existing project** -> Select GitHub and choose your repository.
4. Netlify will automatically detect the settings. Do not click deploy yet!
5. Click **Add environment variables**. This is where you paste all those secret keys you saved:
   - `VITE_RAZORPAY_KEY_ID` = (Your Razorpay Key ID)
   - `RAZORPAY_KEY_SECRET` = (Your Razorpay Key Secret)
   - `VITE_SUPABASE_URL` = (Your Supabase Project URL)
   - `VITE_SUPABASE_ANON_KEY` = (Your Supabase Anon Key)
   - `SUPABASE_SERVICE_KEY` = (Your Supabase Service Role Key)
   - `RESEND_API_KEY` = (Your Resend API Key)
   - `AISENSY_API_KEY` = (Your AiSensy API Key)
   - `GOOGLE_CLIENT_EMAIL` = (The email from the JSON file)
   - `GOOGLE_PRIVATE_KEY` = (The long private key from the JSON file)
   - `GOOGLE_SHEET_ID` = (The ID of your Google Sheet)
6. Click **Deploy Site**.

Wait a minute or two, and Netlify will give you a live URL. Your Pool Party Booking System is now live! 🎉

---

### How to test it locally right now:
Since you are running `npm run dev` in your terminal, you can open your browser to `http://localhost:5173`. 
However, the **payments and ticket generation will fail** right now because the Netlify Functions (the backend) aren't running locally yet, and we haven't added the secret keys to a local `.env` file. 

**To test locally with payments:**
1. Create a file named `.env` in your project folder.
2. Paste your keys inside it (like `VITE_RAZORPAY_KEY_ID=rzp_test_...`)
3. Install Netlify CLI: `npm install -g netlify-cli`
4. Stop `npm run dev` and run `netlify dev` instead. This runs both the frontend and the backend together!
