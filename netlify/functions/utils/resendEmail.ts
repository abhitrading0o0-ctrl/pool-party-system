import { Resend } from 'resend';

export async function sendEmailConfirmation(bookingData: any) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn('Resend API key is not configured. Skipping email.');
      return;
    }

    const resend = new Resend(apiKey);
    
    await resend.emails.send({
      from: 'The Grand Heritage Resort <bookings@yourdomain.com>',
      to: [bookingData.email],
      subject: 'Booking Confirmed - Pool Party Event',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background-color: #0b0b0b; color: #ffffff; padding: 20px; text-align: center;">
          <h1 style="color: #D4AF37;">Booking Confirmed!</h1>
          <p>Thank you, ${bookingData.fullName}. Your booking for the Pool Party at The Grand Heritage Resort is confirmed.</p>
          <hr style="border-color: #D4AF37; margin: 20px 0;">
          <h2>Booking Details</h2>
          <p><strong>Booking ID:</strong> ${bookingData.ticketId}</p>
          <p><strong>Package:</strong> ${bookingData.packageType}</p>
          <p><strong>Amount Paid:</strong> ₹${bookingData.amount}</p>
          <p><strong>Location:</strong> Pathauli Road, Agra</p>
          <br/>
          <p>Please keep this email safe. Your digital ticket QR code is accessible via the confirmation page.</p>
        </div>
      `
    });

    console.log('Confirmation email sent to', bookingData.email);
  } catch (error) {
    console.error('Resend Email error:', error);
  }
}
