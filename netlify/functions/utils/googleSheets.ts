import { google } from 'googleapis';

export async function appendToSheet(bookingData: any) {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    if (!spreadsheetId || !process.env.GOOGLE_CLIENT_EMAIL) {
      console.warn('Google Sheets integration is not configured. Skipping append.');
      return;
    }

    const values = [
      [
        new Date().toISOString(),
        bookingData.ticketId,
        bookingData.fullName,
        bookingData.mobile,
        bookingData.email,
        bookingData.aadhar,
        bookingData.packageType,
        bookingData.amount,
        'PAID',
        bookingData.paymentId
      ]
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:J',
      valueInputOption: 'USER_ENTERED',
      requestBody: { values }
    });

    console.log('Appended to Google Sheets successfully.');
  } catch (error) {
    console.error('Google Sheets error:', error);
  }
}
