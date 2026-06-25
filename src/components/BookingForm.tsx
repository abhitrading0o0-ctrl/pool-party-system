import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

type FormData = {
  fullName: string;
  mobile: string;
  email: string;
  aadhar: string;
  packageType: string;
  specialNotes?: string;
  agreed: boolean;
};

const packagePrices: Record<string, number> = {
  'Female Stag': 999,
  'Male Stag': 1399,
  'Couple Entry': 2100
};

const BookingForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();
  
  const selectedPackage = watch('packageType');
  const amount = selectedPackage ? packagePrices[selectedPackage] : 0;

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Step 1: Create Order via Netlify Function
      const orderResponse = await fetch('/.netlify/functions/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageType: data.packageType, amount })
      });
      
      if (!orderResponse.ok) throw new Error('Failed to create order');
      const orderData = await orderResponse.json();

      // Step 2: Initialize Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_placeholder', // To be set in env
        amount: orderData.amount,
        currency: "INR",
        name: "The Grand Heritage Resort",
        description: `Pool Party - ${data.packageType}`,
        image: "/images/logoresort.png",
        order_id: orderData.id,
        handler: async function (response: any) {
          toast.loading('Verifying payment...', { id: 'payment' });
          
          // Step 3: Verify Payment & Save to DB/Sheets via Netlify Function
          const verifyRes = await fetch('/.netlify/functions/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              bookingData: data
            })
          });

          if (verifyRes.ok) {
            const result = await verifyRes.json();
            toast.success('Payment Successful! Ticket generated.', { id: 'payment' });
            // Redirect to ticket success page or show ticket
            window.location.href = `/ticket/${result.ticketId}`;
          } else {
            toast.error('Payment verification failed.', { id: 'payment' });
          }
        },
        prefill: {
          name: data.fullName,
          email: data.email,
          contact: data.mobile
        },
        theme: {
          color: "#D4AF37"
        }
      };

      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response: any){
        toast.error('Payment failed. Please try again.');
        console.error(response.error);
      });
      rzp.open();

    } catch (error) {
      console.error(error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="booking-form" className="glass-card p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-serif mb-2">Book Your Entry</h2>
        <p className="text-luxury-white/60">Fill details to proceed to payment.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1 text-luxury-gold">Full Name *</label>
          <input 
            {...register('fullName', { required: 'Name is required' })}
            className="input-field" 
            placeholder="John Doe" 
          />
          {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-luxury-gold">Mobile Number *</label>
            <input 
              {...register('mobile', { 
                required: 'Mobile is required',
                pattern: { value: /^[0-9]{10}$/, message: 'Invalid 10-digit number' }
              })}
              className="input-field" 
              placeholder="9876543210" 
            />
            {errors.mobile && <p className="text-red-400 text-xs mt-1">{errors.mobile.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-luxury-gold">Email Address *</label>
            <input 
              type="email"
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
              })}
              className="input-field" 
              placeholder="john@example.com" 
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-luxury-gold">Aadhar Number *</label>
            <input 
              {...register('aadhar', { 
                required: 'Aadhar is required',
                maxLength: { value: 8, message: 'Max 8 digits allowed' },
                pattern: { value: /^[0-9]{1,8}$/, message: 'Only numbers allowed' }
              })}
              className="input-field" 
              placeholder="Last 8 digits" 
              maxLength={8}
            />
            {errors.aadhar && <p className="text-red-400 text-xs mt-1">{errors.aadhar.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-luxury-gold">Package Selection *</label>
            <select 
              id="package-select"
              {...register('packageType', { required: 'Please select a package' })}
              className="input-field appearance-none"
            >
              <option value="" disabled className="bg-luxury-dark text-white/50">Select Package</option>
              <option value="Female Stag" className="bg-luxury-dark text-white">Female Stag - ₹999</option>
              <option value="Male Stag" className="bg-luxury-dark text-white">Male Stag - ₹1399</option>
              <option value="Couple Entry" className="bg-luxury-dark text-white">Couple Entry - ₹2100</option>
            </select>
            {errors.packageType && <p className="text-red-400 text-xs mt-1">{errors.packageType.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-luxury-gold">Special Notes (Optional)</label>
          <textarea 
            {...register('specialNotes')}
            className="input-field resize-none h-24" 
            placeholder="Any special requests?" 
          />
        </div>

        <div className="flex items-start mt-4">
          <input 
            type="checkbox" 
            id="terms"
            {...register('agreed', { required: 'You must agree to the terms' })}
            className="mt-1 mr-3 w-4 h-4 accent-luxury-gold"
          />
          <label htmlFor="terms" className="text-sm text-luxury-white/70">
            I agree to the event terms and conditions, refund policy, and confirm that all details provided are accurate.
          </label>
        </div>
        {errors.agreed && <p className="text-red-400 text-xs mt-1">{errors.agreed.message}</p>}

        <div className="pt-4 border-t border-luxury-gold/20 mt-6 flex justify-between items-center">
          <div>
            <p className="text-sm text-luxury-white/60">Total Amount</p>
            <p className="text-3xl font-serif text-luxury-gold">₹{amount}</p>
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting || amount === 0}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Processing...' : 'Proceed To Payment'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
