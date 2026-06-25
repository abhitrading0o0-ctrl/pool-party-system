import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import TicketSuccess from './pages/TicketSuccess';
import AdminDashboard from './pages/AdminDashboard';
import StaffCheckIn from './pages/StaffCheckIn';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-luxury-black text-luxury-white flex flex-col font-sans">
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/ticket/:ticketId" element={<TicketSuccess />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/staff" element={<StaffCheckIn />} />
          </Routes>
        </main>
        
        <footer className="bg-luxury-dark py-8 text-center text-luxury-white/50 text-sm">
          <div className="container mx-auto px-4">
            <p className="mb-2">&copy; {new Date().getFullYear()} The Grand Heritage Resort. All rights reserved.</p>
            <p>Event Managed by Mayur Events</p>
          </div>
        </footer>
      </div>
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#141414',
            color: '#D4AF37',
            border: '1px solid rgba(212, 175, 55, 0.2)',
          },
        }}
      />
    </Router>
  );
}

export default App;
