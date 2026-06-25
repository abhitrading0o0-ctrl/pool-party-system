import { Handler } from '@netlify/functions';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { appendToSheet } from './utils/googleSheets';
import { sendEmailConfirmation } from './utils/resendEmail';
import { sendWhatsAppConfirmation } from './utils/aisensyWhatsApp';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY || ''; // Use service key for backend
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, bookingData } = JSON.parse(event.body || '{}');

    // Verify signature
    const secret = process.env.RAZORPAY_KEY_SECRET || 'dummy_secret';
    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    if (generated_signature !== razorpay_signature) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid payment signature' }) };
    }

    // Generate Ticket ID
    const ticketId = `GHR-PP-${Math.floor(1000 + Math.random() * 9000)}`;

    // Save to Supabase
    if (supabaseUrl && supabaseServiceKey) {
      const { error } = await supabase.from('bookings').insert([{
        ticket_id: ticketId,
        full_name: bookingData.fullName,
        mobile_number: bookingData.mobile,
        email_address: bookingData.email,
        aadhar_number: bookingData.aadhar,
        package_type: bookingData.packageType,
        amount: bookingData.amount || 0,
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id,
        payment_status: 'SUCCESS',
        check_in_status: false
      }]);
      
      if (error) {
        console.error('Supabase Insert Error:', error);
      }
    }

    // Optional: Add logic here to append to Google Sheets
    const fullBookingData = {
      ...bookingData,
      ticketId,
      paymentId: razorpay_payment_id
    };

    // Run integrations asynchronously
    Promise.all([
      appendToSheet(fullBookingData),
      sendEmailConfirmation(fullBookingData),
      sendWhatsAppConfirmation(fullBookingData)
    ]).catch(err => console.error('Integration Error:', err));

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true, ticketId })
    };
  } catch (error) {
    console.error('Verify Payment Error:', error);
    return { statusCode: 500, body: JSON.stringify({ error: 'Payment verification failed' }) };
  }
};
