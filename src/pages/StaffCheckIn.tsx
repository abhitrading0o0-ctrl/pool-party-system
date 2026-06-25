import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';
import { Scan, CheckCircle2, XCircle } from 'lucide-react';

const StaffCheckIn: React.FC = () => {
  const [scannedData, setScannedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scanResult, setScanResult] = useState<'success' | 'already_checked_in' | 'invalid' | null>(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    );

    scanner.render(onScanSuccess, onScanFailure);

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear html5QrcodeScanner. ", error));
    };
  }, []);

  const onScanSuccess = async (decodedText: string) => {
    if (isProcessing) return;
    
    try {
      setIsProcessing(true);
      setScanResult(null);
      const data = JSON.parse(decodedText);
      
      if (!data.ticket_id) throw new Error('Invalid QR Format');
      
      setScannedData(data);

      // Verify with database
      const { data: booking, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('ticket_id', data.ticket_id)
        .single();

      if (error || !booking) {
        setScanResult('invalid');
        toast.error('Invalid Ticket ID');
        return;
      }

      setScannedData(booking);

      if (booking.check_in_status) {
        setScanResult('already_checked_in');
        toast.error('Ticket Already Used!');
      } else {
        // Mark as checked in
        const { error: updateError } = await supabase
          .from('bookings')
          .update({ check_in_status: true })
          .eq('ticket_id', booking.ticket_id);

        if (updateError) {
          toast.error('Failed to update status.');
        } else {
          setScanResult('success');
          toast.success('Successfully Checked In!');
        }
      }
    } catch (err) {
      console.error(err);
      setScanResult('invalid');
      toast.error('Invalid QR Code');
    } finally {
      setTimeout(() => setIsProcessing(false), 3000); // 3 seconds cooldown before next scan
    }
  };

  const onScanFailure = (error: any) => {
    // handle scan failure, usually better to ignore and keep scanning
    console.debug('Scan failed:', error);
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-luxury-black flex flex-col items-center">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif text-luxury-gold flex items-center justify-center">
          <Scan className="w-8 h-8 mr-3" />
          Staff Check-in
        </h1>
        <p className="text-luxury-white/60 mt-2">Scan QR codes to verify entry</p>
      </div>

      <div className="w-full max-w-md bg-white rounded-xl overflow-hidden mb-8 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
        <div id="qr-reader" className="w-full border-none"></div>
      </div>

      {scannedData && (
        <div className={`w-full max-w-md glass-card p-6 border-2 transition-colors ${
          scanResult === 'success' ? 'border-green-500/50' : 
          scanResult === 'already_checked_in' ? 'border-red-500/50' : 'border-luxury-gold/30'
        }`}>
          {scanResult === 'success' && (
            <div className="flex items-center text-green-400 mb-4 justify-center">
              <CheckCircle2 className="w-6 h-6 mr-2" />
              <span className="font-bold text-lg">Valid & Checked In</span>
            </div>
          )}
          
          {scanResult === 'already_checked_in' && (
            <div className="flex items-center text-red-400 mb-4 justify-center">
              <XCircle className="w-6 h-6 mr-2" />
              <span className="font-bold text-lg">Ticket Already Used!</span>
            </div>
          )}

          {scanResult === 'invalid' && (
            <div className="flex items-center text-red-400 mb-4 justify-center">
              <XCircle className="w-6 h-6 mr-2" />
              <span className="font-bold text-lg">Invalid Ticket</span>
            </div>
          )}

          <div className="space-y-3 mt-4">
            <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
              <span className="text-luxury-white/50">Ticket ID</span>
              <span className="font-mono">{scannedData.ticket_id}</span>
            </div>
            <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
              <span className="text-luxury-white/50">Name</span>
              <span className="font-semibold">{scannedData.full_name || scannedData.name || 'N/A'}</span>
            </div>
            <div className="flex justify-between border-b border-luxury-gold/10 pb-2">
              <span className="text-luxury-white/50">Package</span>
              <span className="font-semibold">{scannedData.package_type || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-luxury-white/50">Status</span>
              <span className="font-semibold">{scannedData.payment_status || 'PAID'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffCheckIn;
