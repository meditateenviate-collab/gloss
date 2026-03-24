import { useState, useEffect } from 'react';
import { Mail, Phone, Calendar, Clock, User, CheckCircle2, ChevronDown, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import DatePicker from 'react-datepicker';
import { setHours, setMinutes } from 'date-fns';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const TIERS = [
  "Exterior",
  "Exterior & Interior",
  "Interior Deep Clean",
  "Headlight Restoration",
  "Wheel & Tire Shine",
  "Full Monthly Pass"
];

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

export default function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tier: '',
    date: null as Date | null,
  });

  useEffect(() => {
    const handleHashChange = () => {
      const params = new URLSearchParams(window.location.hash.split('?')[1]);
      const tierParam = params.get('tier');
      if (tierParam) {
        const matchedTier = TIERS.find(t => t.toLowerCase().includes(tierParam.toLowerCase()));
        if (matchedTier) {
          setFormData(prev => ({ ...prev, tier: matchedTier }));
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleFirestoreError = (err: unknown, operationType: OperationType, path: string | null) => {
    const errInfo: FirestoreErrorInfo = {
      error: err instanceof Error ? err.message : String(err),
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    setError("There was an issue processing your request. Please try again or contact us directly.");
    setIsSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const bookingsRef = collection(db, 'bookings');
      await addDoc(bookingsRef, {
        ...formData,
        date: formData.date?.toISOString(),
        createdAt: serverTimestamp(),
        status: 'pending',
        to: 'autoglossy32@gmail.com',
        message: {
          subject: `New Booking Request from ${formData.name}`,
          text: `New booking request received:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nTier: ${formData.tier}\nRequested Date: ${formData.date?.toLocaleString()}`,
          html: `
            <h2>New Booking Request</h2>
            <p><strong>Name:</strong> ${formData.name}</p>
            <p><strong>Email:</strong> ${formData.email}</p>
            <p><strong>Phone:</strong> ${formData.phone}</p>
            <p><strong>Tier:</strong> ${formData.tier}</p>
            <p><strong>Requested Date:</strong> ${formData.date?.toLocaleString()}</p>
          `
        }
      });

      setIsSubmitted(true);
      setIsSubmitting(false);
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          tier: '',
          date: null,
        });
      }, 5000);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'bookings');
    }
  };

  return (
    <div className="relative">
      {!isSubmitted ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-display font-bold mb-2">Reserve Your Session</h3>
            
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            {/* Name */}
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
              <input
                required
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email */}
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>

              {/* Phone */}
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-blue transition-colors" />
                <input
                  required
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                />
              </div>
            </div>

            {/* Tier Selection */}
            <div className="relative group">
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              <select
                required
                value={formData.tier}
                onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-4 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all appearance-none text-gray-300"
              >
                <option value="" disabled className="bg-brand-black">Select Service Tier</option>
                {TIERS.map(tier => (
                  <option key={tier} value={tier} className="bg-brand-black">{tier}</option>
                ))}
              </select>
            </div>

            {/* Date & Time Picker */}
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 z-10 pointer-events-none" />
              <DatePicker
                required
                selected={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                showTimeSelect
                dateFormat="MMMM d, yyyy h:mm aa"
                placeholderText="Select Date & Time"
                minDate={new Date()}
                minTime={setHours(setMinutes(new Date(), 0), 8)}
                maxTime={setHours(setMinutes(new Date(), 0), 20)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                calendarClassName="glass-dark border-white/10 text-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-brand-blue text-white font-bold py-5 rounded-2xl shadow-lg shadow-brand-blue/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Clock className="w-4 h-4" />
            )}
            {isSubmitting ? 'Processing...' : 'Confirm Booking'}
          </button>
        </form>
      ) : (
        <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-brand-blue/5 border border-brand-blue/20 rounded-[3rem]">
          <div className="w-20 h-20 bg-brand-blue/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-brand-blue" />
          </div>
          <h3 className="text-3xl font-display font-bold mb-4">Request Received!</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Thank you, <span className="text-white font-bold">{formData.name.split(' ')[0]}</span>. 
            We've received your request for the <span className="text-brand-blue font-bold">{formData.tier}</span>. 
            We'll contact you shortly at <span className="text-white">{formData.phone}</span> to confirm.
          </p>
          <div className="text-xs text-gray-500 uppercase tracking-widest">
            Redirecting in a few seconds...
          </div>
        </div>
      )}

      {/* Custom styles for DatePicker */}
      <style>{`
        .react-datepicker {
          background-color: #0a0a0a !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 1.5rem !important;
          font-family: inherit !important;
          color: white !important;
          overflow: hidden;
        }
        .react-datepicker__header {
          background-color: #111 !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
        }
        .react-datepicker__current-month, .react-datepicker__day-name, .react-datepicker-time__header {
          color: white !important;
        }
        .react-datepicker__day {
          color: #999 !important;
        }
        .react-datepicker__day:hover {
          background-color: rgba(0, 112, 243, 0.2) !important;
          color: white !important;
        }
        .react-datepicker__day--selected {
          background-color: #0070F3 !important;
          color: white !important;
        }
        .react-datepicker__time-container {
          border-left: 1px solid rgba(255, 255, 255, 0.1) !important;
          background-color: #0a0a0a !important;
        }
        .react-datepicker__time-list-item {
          color: #999 !important;
          background-color: transparent !important;
        }
        .react-datepicker__time-list-item:hover {
          background-color: rgba(0, 112, 243, 0.2) !important;
          color: white !important;
        }
        .react-datepicker__time-list-item--selected {
          background-color: #0070F3 !important;
          color: white !important;
        }
        .react-datepicker__day--disabled {
          color: #333 !important;
        }
      `}</style>
    </div>
  );
}
