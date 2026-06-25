import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { Download, CheckCircle2 } from 'lucide-react';

// In a real app, you would fetch this from Supabase using the ticketId
// For the demo, we will use mock data if not found.

const TicketSuccess: React.FC = () => {
  const { ticketId } = useParams();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Simulate fetching ticket data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [ticketId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // QR Code data payload
  const qrData = JSON.stringify({
    ticket_id: ticketId,
    event: "Pool Party - The Grand Heritage Resort",
    status: "PAID"
  });

  return (
    <div className="min-h-screen py-20 px-4 bg-luxury-black relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-luxury-gold/10 to-transparent"></div>
      
      <div className="container mx-auto relative z-10 flex flex-col items-center">
        <div className="flex items-center text-green-400 mb-8">
          <CheckCircle2 className="w-8 h-8 mr-3" />
          <h1 className="text-3xl font-serif">Booking Confirmed!</h1>
        </div>
        
        <p className="text-luxury-white/70 mb-12 text-center max-w-md">
          Your payment was successful. A confirmation has been sent to your WhatsApp and Email.
        </p>

        {/* Digital Ticket Card */}
        <div id="digital-ticket" className="bg-luxury-dark border border-luxury-gold/30 rounded-2xl p-8 max-w-md w-full shadow-[0_0_30px_rgba(212,175,55,0.1)] relative overflow-hidden">
          {/* Ticket Header */}
          <div className="flex flex-col items-center border-b border-luxury-gold/20 pb-6 mb-6">
            <img src="/images/logoresort.png" alt="Resort Logo" className="h-16 object-contain mb-4" />
            <h2 className="text-2xl font-serif text-luxury-gold text-center uppercase tracking-widest">Pool Party</h2>
            <p className="text-xs text-luxury-white/50 mt-1">The Grand Heritage Resort, Agra</p>
          </div>
          
          {/* Ticket Details */}
          <div className="space-y-4 mb-8">
            <div className="flex justify-between">
              <span className="text-luxury-white/50 text-sm">Booking ID</span>
              <span className="font-mono font-bold text-luxury-gold">{ticketId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-luxury-white/50 text-sm">Name</span>
              <span className="font-semibold text-right">VIP Guest</span>
            </div>
            <div className="flex justify-between">
              <span className="text-luxury-white/50 text-sm">Package</span>
              <span className="font-semibold text-right">Couple Entry</span>
            </div>
            <div className="flex justify-between">
              <span className="text-luxury-white/50 text-sm">Venue</span>
              <span className="font-semibold text-right">Pathauli Road, Agra</span>
            </div>
          </div>
          
          {/* QR Code */}
          <div className="bg-white p-4 rounded-xl flex justify-center mx-auto w-max mb-6">
            <QRCodeSVG value={qrData} size={150} level="H" />
          </div>
          
          <p className="text-center text-xs text-luxury-white/40 mb-4">
            Please present this QR code at the entry gates.
          </p>
          
          {/* Tear line aesthetic */}
          <div className="absolute left-0 right-0 bottom-24 flex items-center justify-between px-[-10px]">
            <div className="w-4 h-4 rounded-full bg-luxury-black -ml-2"></div>
            <div className="flex-grow border-t-2 border-dashed border-luxury-gold/20 mx-2"></div>
            <div className="w-4 h-4 rounded-full bg-luxury-black -mr-2"></div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button 
            className="flex items-center text-luxury-black bg-luxury-gold px-6 py-3 rounded hover:bg-luxury-goldLight transition-colors font-semibold"
            onClick={() => window.print()}
          >
            <Download className="w-5 h-5 mr-2" />
            Save Ticket
          </button>
          <Link 
            to="/"
            className="flex items-center text-luxury-white border border-luxury-gold/50 px-6 py-3 rounded hover:bg-luxury-gold/10 transition-colors font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TicketSuccess;
