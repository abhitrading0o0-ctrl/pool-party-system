import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Download, Search, Filter } from 'lucide-react';

interface Booking {
  id: string;
  ticket_id: string;
  full_name: string;
  mobile_number: string;
  email_address: string;
  package_type: string;
  payment_status: string;
  check_in_status: boolean;
  created_at: string;
}

const AdminDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPackage, setFilterPackage] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = 
      b.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      b.ticket_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.mobile_number.includes(searchTerm);
      
    const matchesPackage = filterPackage ? b.package_type === filterPackage : true;
    
    return matchesSearch && matchesPackage;
  });

  const exportCSV = () => {
    const headers = ['Ticket ID,Name,Mobile,Email,Package,Payment Status,Checked In,Date\n'];
    const csvContent = headers.concat(
      filteredBookings.map(b => 
        `${b.ticket_id},"${b.full_name}",${b.mobile_number},${b.email_address},${b.package_type},${b.payment_status},${b.check_in_status},${new Date(b.created_at).toLocaleString()}`
      )
    ).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `bookings_export_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-luxury-black text-luxury-white">
      <div className="container mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-8 border-b border-luxury-gold/20 pb-4">
          <h1 className="text-3xl font-serif text-luxury-gold">Admin Dashboard</h1>
          <button 
            onClick={exportCSV}
            className="flex items-center text-sm bg-luxury-gold text-luxury-black px-4 py-2 rounded font-semibold hover:bg-luxury-goldLight transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-white/40 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by Name, Mobile or Ticket ID..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-luxury-dark border border-luxury-gold/30 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-luxury-gold transition-colors"
            />
          </div>
          <div className="relative w-full md:w-64">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-white/40 w-5 h-5" />
            <select 
              value={filterPackage}
              onChange={e => setFilterPackage(e.target.value)}
              className="w-full appearance-none bg-luxury-dark border border-luxury-gold/30 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-luxury-gold transition-colors"
            >
              <option value="">All Packages</option>
              <option value="Female Stag">Female Stag</option>
              <option value="Male Stag">Male Stag</option>
              <option value="Couple Entry">Couple Entry</option>
            </select>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-luxury-gold/10 border-b border-luxury-gold/20">
                  <th className="p-4 font-semibold text-luxury-gold">Ticket ID</th>
                  <th className="p-4 font-semibold text-luxury-gold">Name</th>
                  <th className="p-4 font-semibold text-luxury-gold">Contact</th>
                  <th className="p-4 font-semibold text-luxury-gold">Package</th>
                  <th className="p-4 font-semibold text-luxury-gold">Status</th>
                  <th className="p-4 font-semibold text-luxury-gold">Check-in</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-luxury-white/50">Loading bookings...</td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-luxury-white/50">No bookings found.</td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-luxury-gold/10 hover:bg-luxury-gold/5 transition-colors">
                      <td className="p-4 font-mono text-sm">{booking.ticket_id}</td>
                      <td className="p-4">{booking.full_name}</td>
                      <td className="p-4 text-sm">
                        <div>{booking.mobile_number}</div>
                        <div className="text-luxury-white/50 text-xs">{booking.email_address}</div>
                      </td>
                      <td className="p-4">
                        <span className="bg-luxury-dark border border-luxury-gold/30 px-2 py-1 rounded text-xs">
                          {booking.package_type}
                        </span>
                      </td>
                      <td className="p-4 text-sm">
                        <span className="text-green-400">{booking.payment_status}</span>
                      </td>
                      <td className="p-4">
                        {booking.check_in_status ? (
                          <span className="text-green-400 font-semibold text-sm">Yes</span>
                        ) : (
                          <span className="text-luxury-white/30 text-sm">No</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
