export async function sendWhatsAppConfirmation(bookingData: any) {
  try {
    const apiKey = process.env.AISENSY_API_KEY;
    if (!apiKey) {
      console.warn('AiSensy API key is not configured. Skipping WhatsApp message.');
      return;
    }

    const payload = {
      apiKey: apiKey,
      campaignName: "pool_party_booking_confirmation",
      destination: "91" + bookingData.mobile.replace(/\D/g, ''),
      userName: bookingData.fullName,
      templateParams: [
        bookingData.ticketId,
        bookingData.fullName,
        bookingData.packageType
      ],
      // Media parameter can be added here if template supports media attachment
    };

    const response = await fetch('https://backend.aisensy.com/campaign/t1/api/v2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AiSensy Error Response:', errorText);
    } else {
      console.log('WhatsApp confirmation sent to', bookingData.mobile);
    }
  } catch (error) {
    console.error('AiSensy Request error:', error);
  }
}
