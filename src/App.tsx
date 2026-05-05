/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  ArrowRight,
  ArrowLeft,
  User,
  Calendar,
  CheckCircle2,
  Lock,
  ShieldCheck,
  CreditCard,
  Loader2,
  Info,
  Moon,
  Star,
  Quote
} from 'lucide-react';

// --- Components ---

// --- Constants ---
const LOGO_URL = "https://willowblossomoasis.com/wp-content/uploads/2024/01/Willow-Blossom-Oasis-Logo.png"; // Placeholder - replace with actual logo URL

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: 'home' | 'about' | 'services' | 'location' | 'contact' | 'testimonials' | 'booking', setCurrentPage: (page: 'home' | 'about' | 'services' | 'location' | 'contact' | 'testimonials' | 'booking') => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', action: () => setCurrentPage('home') },
    { name: 'About', action: () => setCurrentPage('about') },
    { name: 'Services', action: () => setCurrentPage('services') },
    { name: 'Location', action: () => setCurrentPage('location') },
    { name: 'Contact', action: () => setCurrentPage('contact') },
    { name: 'Testimonials', action: () => setCurrentPage('testimonials') },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || currentPage === 'booking' ? 'bg-white shadow-sm py-3' : 'bg-white/80 backdrop-blur-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setCurrentPage('home')}
        >
          <img src={LOGO_URL} alt="Willow Blossom Oasis logo" className="h-12 w-auto object-contain" />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => {
            const isActive = currentPage === link.name.toLowerCase();
            return (
              <button 
                key={link.name} 
                onClick={link.action}
                className={`text-xs font-semibold tracking-wider transition-all duration-300 relative py-1 cursor-pointer ${
                  isActive ? 'text-brand-primary' : 'text-slate-500 hover:text-brand-primary'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div 
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
          <button 
            onClick={() => setCurrentPage('booking')}
            className="bg-[#bb6bd9] text-white px-7 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-all shadow-md shadow-brand-primary/10 cursor-pointer"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 flex flex-col items-center space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                className="text-lg font-medium"
                onClick={() => { link.action(); setIsOpen(false); }}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => { setCurrentPage('booking'); setIsOpen(false); }}
              className="bg-brand-primary text-white px-8 py-3 rounded-full text-lg font-medium shadow-lg shadow-brand-primary/20"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SERVICES = [
  {
    name: "Deep Tissue Massage",
    price: 145,
    duration: "90 min",
    description: "A therapeutic approach focused on realigning deeper layers of muscles and connective tissue. Ideal for chronic aches and contracted areas.",
    image: "/deep-tissue-massage.jpg"
  },
  {
    name: "Stretch Therapy",
    price: 110,
    duration: "60 min",
    description: "Improve mobility and flexibility through practitioner-assisted stretching. Release muscular tension and improve range of motion.",
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Cupping Therapy",
    price: 125,
    duration: "75 min",
    description: "An ancient technique utilizing suction to stimulate blood flow and facilitate healing. Promotes cell repair and alleviates inflammation.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop"
  },
  {
    name: "Shiatsu Massage",
    price: 155,
    duration: "90 min",
    description: "A traditional Japanese modality that applies rhythmic pressure to meridian points to harmonize energy flow and emotional balance.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Relaxation Massage",
    price: 95,
    duration: "60 min",
    description: "Swedish-style treatment aimed at pure de-stressing. Long, gliding strokes soothe the nervous system for total serenity.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Myofascial Release",
    price: 160,
    duration: "90 min",
    description: "Targeted manual therapy for the fascia. This technique releases intense structural tightness and restores postural integrity.",
    image: "https://images.unsplash.com/photo-1616394584738-96817752e505?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Hot Stone Massage",
    price: 180,
    duration: "90 min",
    description: "Heated Himalayan salt stones melt away tension, gently exfoliate, and provide deep warmth to the musculature.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
  }
];

const BookingPage = ({ initialService, setSelectedServiceGlobal }: { initialService: string, setSelectedServiceGlobal: (s: string) => void }) => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedProfessional, setSelectedProfessional] = useState('Elena Vance');

  // Sync back to global if changed inside BookingPage
  useEffect(() => {
    setSelectedServiceGlobal(selectedService);
  }, [selectedService, setSelectedServiceGlobal]);

  const [selectedDate, setSelectedDate] = useState('Nov 10, 2024');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 10)); // Nov 10, 2024
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Check if we just returned from Stripe success or cancel (direct navigation fallback)
    const query = new URLSearchParams(window.location.search);
    if (query.get('success')) {
      setStep(4);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (query.get('canceled')) {
      alert("The payment was canceled. Please try again when you are ready.");
      setStep(3);
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    // Listen for messages from the Stripe popup
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'STRIPE_PAYMENT_SUCCESS') {
        console.log('Payment success received via postMessage');
        setStep(4);
        setIsProcessing(false);
      } else if (event.data?.type === 'STRIPE_PAYMENT_CANCEL') {
        console.log('Payment cancel received via postMessage');
        alert("The payment was canceled. Please try again when you are ready.");
        setIsProcessing(false);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handlePayment = async () => {
    console.log('Initiating payment process...');
    
    if (!agreedToTerms) {
      alert("Please check the 'I agree to the Terms and Conditions' box before proceeding.");
      return;
    }
    
    setIsProcessing(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          serviceName: selectedService,
          amount: totalAmount,
          customerEmail: formData.email,
          customerName: formData.fullName,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Server error (${response.status})`);
      }

      const data = await response.json();

      if (data.url) {
        console.log('Opening Stripe Checkout in new window...');
        // Opening in a popup is standard for iframe-embedded apps
        const width = 600;
        const height = 800;
        const left = (window.innerWidth / 2) - (width / 2);
        const top = (window.innerHeight / 2) - (height / 2);
        
        const stripeWindow = window.open(
          data.url, 
          'StripeCheckout', 
          `width=${width},height=${height},left=${left},top=${top},scrollbars=yes`
        );

        if (!stripeWindow) {
          // If popup is blocked, fallback to a direct redirect so payment can still proceed.
          alert('Please allow popups to complete your payment. Redirecting to Stripe now...');
          window.location.href = data.url;
          return;
        }
      } else {
        throw new Error('No checkout URL returned from server');
      }
    } catch (error: any) {
      console.error('STRICT PAYMENT ERROR:', error);
      alert(`PAYMENT FAILED: ${error.message}`);
      setIsProcessing(false);
    }
  };

  const services = SERVICES;

  const professionals = [
    { name: 'Elena Vance', role: 'Senior Specialist', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop' },
    { name: 'Julian Rivers', role: 'Holistic Practitioner', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop' },
  ];

  const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  const currentServiceDetails = services.find(s => s.name === selectedService) || services[0];
  const professionalDetails = professionals.find(p => p.name === selectedProfessional) || professionals[0];
  const serviceFee = 15.00;
  const totalAmount = currentServiceDetails.price + serviceFee;

  // Helper to get day name for Step 3
  const getDayName = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { weekday: 'long' });
    } catch {
      return 'Sunday';
    }
  };

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handleDateClick = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const formatted = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    setSelectedDate(formatted);
  };

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const days = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const prevMonthDays = daysInMonth(year, month - 1);
    const calendarDays = [];

    // Prev month padding
    for (let i = startDay - 1; i >= 0; i--) {
      calendarDays.push(<td key={`prev-${i}`} className="py-2 opacity-20 text-slate-300">{prevMonthDays - i}</td>);
    }

    // Current month days
    for (let d = 1; d <= days; d++) {
      const isSelected = selectedDate === new Date(year, month, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      calendarDays.push(
        <td key={d} className="relative py-2">
          <button 
            type="button"
            onClick={() => handleDateClick(d)}
            className={`w-8 h-8 flex items-center justify-center mx-auto rounded-full transition-all cursor-pointer text-[10px] font-bold ${
              isSelected ? 'bg-brand-dark text-white shadow-lg shadow-brand-dark/20' : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            {d}
          </button>
        </td>
      );
    }

    const rows = [];
    for (let i = 0; i < calendarDays.length; i += 7) {
      rows.push(<tr key={`row-${i}`}>{calendarDays.slice(i, i + 7)}</tr>);
    }
    return { monthName, year, rows };
  };

  const { monthName, year: displayYear, rows } = renderCalendar();

  return (
    <main className="pt-32 pb-24 bg-[#fdfcfb]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
           {step === 1 ? (
             <>
               <h1 className="text-4xl md:text-6xl font-serif tracking-tight">Secure Your Moment</h1>
               <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                 Begin your journey toward holistic restoration. Each selection is a step closer to deep tranquility.
               </p>
             </>
           ) : (
             <>
               <h1 className="text-4xl md:text-6xl font-serif tracking-tight">Client Information</h1>
               <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
                 Please provide your details to secure your retreat experience.
               </p>
             </>
           )}
        </div>

        {/* Stepper */}
        <div className="max-w-3xl mx-auto mb-20 flex justify-between items-center relative gap-2">
           <div className="absolute top-5 left-0 w-full h-[1px] bg-slate-200 z-0"></div>
           {[
             { num: 1, label: 'Selection' },
             { num: 2, label: 'Details' },
             { num: 3, label: 'Confirm' }
           ].map((s) => (
             <div key={s.num} className="relative z-10 flex flex-col items-center gap-2 md:gap-4">
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs md:text-sm font-bold shadow-sm transition-all duration-500 bg-white ${
                  step === s.num ? 'bg-brand-dark text-white ring-8 ring-brand-dark/5' : 
                  step > s.num ? 'bg-brand-primary/20 text-brand-primary' : 'text-slate-300 border border-slate-100'
                }`}>
                   {step > s.num ? (
                     <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                   ) : s.num}
                </div>
                <span className={`text-[8px] md:text-[10px] font-bold tracking-[0.1em] md:tracking-[0.2em] uppercase ${step >= s.num ? 'text-brand-dark' : 'text-slate-300'}`}>
                  {s.label}
                </span>
             </div>
           ))}
        </div>

        {/* Content Section */}
        <div className="space-y-12">
           
           {/* STEP 1 & 2 CONTENT */}
           {step < 3 && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
               {/* STEP 1: SELECTION */}
               {step === 1 && (
                 <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-6">
                       <h2 className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">CHOOSE YOUR EXPERIENCE</h2>
                       <div className="space-y-4">
                          {services.map((service) => (
                            <div 
                              key={service.name}
                              onClick={() => setSelectedService(service.name)}
                              className={`p-6 md:p-8 rounded-2xl border-2 transition-all cursor-pointer flex justify-between items-center bg-white ${
                                selectedService === service.name ? 'border-brand-dark shadow-xl' : 'border-slate-100 hover:border-slate-200 shadow-sm'
                              }`}
                            >
                               <div className="space-y-1 text-left">
                                  <h3 className="text-xl font-serif text-brand-dark">{service.name}</h3>
                                  <p className="text-sm text-slate-400">{service.duration} • ${service.price}</p>
                               </div>
                               <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                 selectedService === service.name ? 'bg-brand-dark border-brand-dark' : 'border-slate-200'
                               }`}>
                                  {selectedService === service.name && <div className="w-2 h-2 rounded-full bg-white"></div>}
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h2 className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">SELECT PROFESSIONAL</h2>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {professionals.map((prof) => (
                            <div 
                              key={prof.name}
                              onClick={() => setSelectedProfessional(prof.name)}
                              className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 bg-white ${
                                selectedProfessional === prof.name ? 'border-brand-dark shadow-xl' : 'border-slate-100 hover:border-slate-200 shadow-sm'
                              }`}
                            >
                               <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                                  <img src={prof.image} alt={prof.name} className="w-full h-full object-cover" />
                               </div>
                               <div className="space-y-0.5 text-left">
                                  <p className="font-bold text-sm text-brand-dark">{prof.name}</p>
                                  <p className="text-[10px] text-slate-400 uppercase font-medium">{prof.role}</p>
                               </div>
                               {selectedProfessional === prof.name && (
                                  <div className="ml-auto bg-brand-dark text-white rounded-full p-1">
                                     <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                     </svg>
                                  </div>
                               )}
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
                       <div className="space-y-6">
                          <h2 className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">PREFERRED DATE</h2>
                          <div className="p-4 sm:p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm space-y-6">
                             <div className="flex justify-between items-center mb-4">
                                <span className="font-serif">{monthName} {displayYear}</span>
                                <div className="flex gap-4 text-slate-400">
                                   <button onClick={() => changeMonth(-1)} className="hover:text-brand-dark transition-colors cursor-pointer p-1">
                                      <ChevronDown className="w-4 h-4 rotate-90" />
                                   </button>
                                   <button onClick={() => changeMonth(1)} className="hover:text-brand-dark transition-colors cursor-pointer p-1">
                                      <ChevronDown className="w-4 h-4 -rotate-90" />
                                   </button>
                                </div>
                             </div>
                             <table className="w-full text-center text-xs border-separate border-spacing-0">
                                <thead>
                                   <tr className="text-slate-300 font-bold uppercase text-[9px] tracking-widest">
                                      {['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].map(d => <th key={d} className="pb-4">{d}</th>)}
                                   </tr>
                                </thead>
                                <tbody>{rows}</tbody>
                             </table>
                          </div>
                       </div>

                       <div className="space-y-6">
                          <h2 className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">AVAILABLE TIMES</h2>
                          <div className="grid grid-cols-2 gap-3">
                             {timeSlots.map((time) => (
                               <button 
                                 key={time}
                                 onClick={() => setSelectedTime(time)}
                                 className={`py-4 px-6 rounded-xl text-xs font-bold transition-all border-2 ${
                                   selectedTime === time 
                                     ? 'bg-white border-brand-dark text-brand-dark shadow-md' 
                                     : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                                 }`}
                               >
                                 {time}
                               </button>
                             ))}
                          </div>
                          <p className="flex items-center gap-2 text-[10px] text-slate-400 italic">
                             <Clock className="w-3 h-3" /> All times shown in Local (PT)
                          </p>
                       </div>
                    </div>
                 </div>
               )}

               {/* STEP 2: CLIENT INFORMATION */}
               {step === 2 && (
                 <div className="lg:col-span-2 space-y-12 text-left">
                    <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100">
                       <form className="space-y-12">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                             <div className="space-y-2 relative">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                                <input 
                                  type="text" 
                                  placeholder="Evelyn Thorne"
                                  value={formData.fullName}
                                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                  className="w-full py-4 border-b border-slate-200 focus:border-brand-primary outline-none transition-colors text-slate-800 font-serif text-lg bg-transparent"
                                />
                             </div>
                             <div className="space-y-2 relative">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                                <input 
                                  type="tel" 
                                  placeholder="+1 (555) 000-0000"
                                  value={formData.phone}
                                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                  className="w-full py-4 border-b border-slate-200 focus:border-brand-primary outline-none transition-colors text-slate-800 font-serif text-lg bg-transparent"
                                />
                             </div>
                          </div>
                          <div className="space-y-2 relative">
                             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                             <input 
                               type="email" 
                               placeholder="evelyn@oasis.com"
                               value={formData.email}
                               onChange={(e) => setFormData({...formData, email: e.target.value})}
                               className="w-full py-4 border-b border-slate-200 focus:border-brand-primary outline-none transition-colors text-slate-800 font-serif text-lg bg-transparent"
                             />
                          </div>
                          <div className="space-y-4">
                             <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Special Requests or Medical Notes</label>
                             <textarea 
                               placeholder="Mention any allergies or focus areas..."
                               rows={4}
                               value={formData.notes}
                               onChange={(e) => setFormData({...formData, notes: e.target.value})}
                               className="w-full p-6 rounded-2xl bg-slate-50 border border-slate-100 focus:border-brand-primary outline-none transition-all text-slate-600 text-sm italic"
                             ></textarea>
                          </div>
                       </form>
                    </div>
                 </div>
               )}

               {/* Right Summary Column (Step 1 & 2) */}
               <div className="space-y-6 lg:sticky lg:top-32">
                  <div className="bg-[#fdf8f5] rounded-[2rem] p-8 border border-white shadow-2xl relative overflow-hidden">
                     <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 font-sans text-left">Booking Summary</h2>
                     <div className="space-y-8">
                        <div className="flex gap-4 items-center">
                           <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm shrink-0">
                              <img src={currentServiceDetails.image} alt={selectedService} className="w-full h-full object-cover" />
                           </div>
                           <div className="space-y-1 text-left">
                              <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest leading-none mb-1">SERVICE</p>
                              <p className="font-serif text-lg text-brand-dark leading-tight">{selectedService}</p>
                           </div>
                        </div>
                        
                        <div className="space-y-6 pt-6 border-t border-slate-200/50">
                           <div className="flex items-start gap-3">
                              <User className="w-4 h-4 text-slate-400 mt-0.5" />
                              <div className="space-y-0.5 text-left">
                                 <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">Therapist</p>
                                 <p className="text-sm font-medium text-slate-800">{selectedProfessional}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className="w-4 h-4 text-slate-400 mt-0.5" />
                              <div className="space-y-0.5 text-left">
                                 <p className="text-[9px] uppercase font-bold text-slate-400 tracking-widest">Date & Time</p>
                                 <p className="text-sm font-medium text-slate-800">{selectedDate} at {selectedTime}</p>
                              </div>
                           </div>
                        </div>

                        <div className="pt-8 border-t border-slate-200/50 flex justify-between items-baseline">
                           <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">TOTAL</span>
                           <span className="text-2xl font-serif font-bold text-brand-dark">${currentServiceDetails.price.toFixed(2)}</span>
                        </div>

                        <div className="mt-8 bg-white/60 backdrop-blur-sm p-4 rounded-xl flex items-center gap-3 border border-white">
                           <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center text-white">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                           </div>
                           <p className="text-[9px] font-medium text-slate-500 leading-tight text-left">Secure checkout powered by Stripe</p>
                        </div>
                     </div>
                  </div>
               </div>
             </div>
           )}

           {/* STEP 3: REVIEW & PAY */}
           {step === 3 && (
             <div className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                   {/* Left Details Cards */}
                   <div className="lg:col-span-2 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         {/* Selected Service Card */}
                         <div className="bg-[#f8f9f8] p-10 rounded-[2.5rem] space-y-6 text-left">
                            <p className="text-[10px] font-bold uppercase text-slate-400 tracking-[0.2em] font-sans">Selected Service</p>
                            <div className="space-y-4">
                               <h3 className="text-4xl font-serif text-brand-dark leading-tight">{selectedService}</h3>
                               <p className="text-slate-500 text-sm leading-relaxed">A bespoke treatment tailored to your body's specific needs, incorporating hot stones and aromatherapy.</p>
                               <div className="flex items-center gap-3 text-brand-dark font-bold text-[10px] uppercase tracking-widest pt-2">
                                  <Clock className="w-4 h-4" /> {currentServiceDetails.duration}
                               </div>
                            </div>
                         </div>

                         {/* Your Professional Card */}
                         <div className="bg-white border border-slate-100 p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-24 h-24 rounded-full overflow-hidden shadow-xl ring-8 ring-slate-50">
                               <img src={professionalDetails.image} alt={selectedProfessional} className="w-full h-full object-cover" />
                            </div>
                            <div className="space-y-2">
                               <p className="text-[10px] font-bold uppercase text-slate-400 tracking-[0.2em]">Your Professional</p>
                               <h3 className="text-3xl font-serif text-brand-dark">{selectedProfessional}</h3>
                               <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{professionalDetails.role}</p>
                            </div>
                         </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         {/* Appointment Time Card */}
                         <div className="bg-white border border-slate-100 p-10 rounded-[2.5rem] space-y-6 text-left">
                            <p className="text-[10px] font-bold uppercase text-slate-400 tracking-[0.2em]">Appointment Time</p>
                            <div className="flex items-center gap-6">
                               <div className="w-14 h-16 bg-brand-secondary/30 rounded-xl flex flex-col items-center justify-center shrink-0 border border-brand-primary/10">
                                  <span className="text-[9px] uppercase font-bold text-brand-primary">
                                     {selectedDate.split(' ')[0]}
                                  </span>
                                  <span className="text-2xl font-serif font-bold text-brand-dark leading-none">
                                     {selectedDate.split(' ')[1].replace(',', '')}
                                  </span>
                               </div>
                               <div className="space-y-1">
                                  <p className="text-2xl font-serif text-brand-dark">{selectedTime}</p>
                                  <p className="text-sm text-slate-400">{getDayName(selectedDate)} Morning</p>
                               </div>
                            </div>
                         </div>

                         {/* User Information Card */}
                         <div className="bg-white border border-slate-100 p-10 rounded-[2.5rem] space-y-8 text-left">
                            <p className="text-[10px] font-bold uppercase text-slate-400 tracking-[0.2em]">Your Information</p>
                            <div className="space-y-6">
                               <div className="flex justify-between items-baseline border-b border-slate-50 pb-4">
                                  <span className="text-xs text-slate-400">Guest</span>
                                  <span className="text-sm font-medium text-slate-800">{formData.fullName || "Guest"}</span>
                               </div>
                               <div className="flex justify-between items-baseline border-b border-slate-50 pb-4">
                                  <span className="text-xs text-slate-400">Email</span>
                                  <span className="text-sm font-medium text-slate-800 truncate max-w-[180px]">{formData.email || "evelyn@oasis.com"}</span>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Right Summary Column (Step 3) - Mirror Image Layout */}
                   <div className="lg:col-span-1 space-y-8">
                      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-50">
                         <div className="h-56 overflow-hidden relative">
                            <img src={currentServiceDetails.image} alt={selectedService} className="w-full h-full object-cover brightness-75 transition-transform duration-1000 transform scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-bottom p-8">
                               <p className="text-white text-xs font-bold uppercase tracking-[0.3em] self-end">Your Oasis Visit</p>
                            </div>
                         </div>
                         <div className="p-10 space-y-8">
                            <div className="flex justify-between items-start">
                               <div className="space-y-1 text-left">
                                  <h4 className="text-xl font-serif text-brand-dark">{selectedService}</h4>
                                  <p className="text-xs text-slate-400">{currentServiceDetails.duration} with {selectedProfessional}</p>
                               </div>
                               <span className="text-lg font-bold text-slate-800">${currentServiceDetails.price.toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                               <span className="text-slate-400 italic">Aromatherapy Upgrade</span>
                               <span className="text-slate-500 font-medium">$0 (Included)</span>
                            </div>

                            <div className="pt-8 border-t border-slate-100 space-y-4 text-left">
                               <div className="flex justify-between text-xs text-slate-400">
                                  <span>Subtotal</span>
                                  <span>${currentServiceDetails.price.toFixed(2)}</span>
                               </div>
                               <div className="flex justify-between text-xs text-slate-400">
                                  <span>Service Fee</span>
                                  <span>${serviceFee.toFixed(2)}</span>
                               </div>
                               <div className="flex justify-between items-baseline pt-4 bg-[#f8f9f8] p-6 rounded-2xl mt-4">
                                  <span className="text-xs font-bold text-slate-800 uppercase tracking-widest">Total to Pay</span>
                                  <span className="text-3xl font-serif font-bold text-brand-dark">${totalAmount.toFixed(2)}</span>
                               </div>
                            </div>

                            <div className="pt-6 flex justify-center items-center gap-3 text-[#bb6bd9] group cursor-pointer">
                               <ShieldCheck className="w-5 h-5" />
                               <p className="text-[10px] font-bold uppercase tracking-widest border-b border-[#bb6bd9]/20 pb-0.5 group-hover:border-[#bb6bd9] transition-all">Secure checkout powered by Stripe</p>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Bottom Terms & Actions for Step 3 */}
                <div className="bg-white rounded-[2.5rem] p-12 border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12 max-w-5xl mx-auto shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
                   <div className="flex items-start gap-5 max-w-lg text-left">
                      <div 
                        className={`mt-1 h-6 w-6 rounded-md border-2 shrink-0 transition-all cursor-pointer flex items-center justify-center ${agreedToTerms ? 'bg-brand-primary border-brand-primary shadow-lg shadow-brand-primary/20' : 'border-slate-200'}`} 
                        onClick={() => setAgreedToTerms(!agreedToTerms)}
                      >
                         {agreedToTerms && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                         I agree to the <span className="text-brand-primary underline font-medium cursor-pointer">Terms and Conditions</span> and understand the 24-hour cancellation policy. I confirm that I have provided accurate health information for this treatment.
                      </p>
                   </div>

                   <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
                      <button 
                        onClick={() => setStep(2)}
                        className="w-full sm:w-auto px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] border-2 border-slate-100 text-slate-400 hover:border-brand-primary hover:text-brand-primary transition-all active:scale-95 cursor-pointer bg-white"
                      >
                         Edit Details
                      </button>
                      <button 
                        disabled={!agreedToTerms || isProcessing}
                        onClick={handlePayment}
                        className={`w-full sm:w-auto bg-brand-primary text-white px-20 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] shadow-[0_20px_50px_rgba(187,107,217,0.3)] transition-all active:scale-95 flex items-center justify-center gap-3 ${(!agreedToTerms || isProcessing) ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:opacity-90 cursor-pointer'}`}
                      >
                         {isProcessing ? (
                           <Loader2 className="w-4 h-4 animate-spin" />
                         ) : (
                           <Lock className="w-4 h-4" />
                         )}
                         {isProcessing ? 'Processing...' : 'Confirm & Pay'}
                      </button>
                   </div>
                </div>
                <p className="text-center text-[10px] font-bold text-slate-400 flex items-center justify-center gap-2 uppercase tracking-[0.2em]">
                   <ShieldCheck className="w-4 h-4" /> You will be redirected to a secure Stripe page to complete your payment.
                </p>
             </div>
           )}

           {/* STEP 4: SUCCESS */}
           {step === 4 && (
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="max-w-xl mx-auto text-center space-y-12 py-20"
             >
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                  className="w-24 h-24 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto ring-8 ring-brand-primary/5"
                >
                   <CheckCircle2 className="w-12 h-12" />
                </motion.div>
                <div className="space-y-4">
                   <h2 className="text-5xl md:text-6xl font-serif text-brand-dark">Booking Confirmed</h2>
                   <p className="text-slate-500 leading-relaxed text-lg max-w-md mx-auto">
                      Thank you, <span className="font-bold text-brand-dark">{formData.fullName || 'Guest'}</span>! Your session at Willow Blossom Oasis has been successfully reserved.
                   </p>
                   <div className="bg-brand-secondary/30 p-5 rounded-2xl inline-block mt-4 border border-brand-primary/5">
                      <p className="text-[10px] font-bold uppercase text-brand-primary tracking-widest mb-1">Confirmation email sent to:</p>
                      <p className="text-sm font-medium text-brand-dark">{formData.email || 'your email'}</p>
                   </div>
                </div>
                
                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-2xl space-y-10 text-left relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 -mr-16 -mt-16 rounded-full blur-2xl"></div>
                   <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-50 pb-6 flex items-center gap-3">
                      <ShieldCheck className="w-4 h-4" /> Appointment Reference: #WBO-{(Math.random() * 10000).toFixed(0)}
                   </h3>
                   <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                      <div className="space-y-1">
                         <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Service</p>
                         <p className="font-serif text-brand-dark text-xl">{selectedService}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Therapist</p>
                         <p className="text-sm font-medium text-slate-800">{selectedProfessional}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Date</p>
                         <p className="text-sm font-medium text-slate-800">{selectedDate}</p>
                      </div>
                      <div className="space-y-1">
                         <p className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Time</p>
                         <p className="text-sm font-medium text-slate-800">{selectedTime}</p>
                      </div>
                   </div>
                </div>

                <div className="space-y-6">
                   <button 
                     onClick={() => window.location.reload()}
                     className="bg-brand-primary text-white px-20 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-[0_20px_50px_rgba(187,107,217,0.3)] transition-all active:scale-95 cursor-pointer w-full transform hover:-translate-y-1"
                   >
                      Return to Home Screen
                   </button>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Need to change your booking? Contact support.</p>
                </div>
             </motion.div>
           )}

        </div>

        {/* Navigation Buttons (Hide on step 3 & 4) */}
        {step < 3 && (
          <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-0 bg-transparent">
             <button 
               onClick={() => setStep(prev => Math.max(1, prev - 1))}
               disabled={step === 1}
               className={`w-full sm:w-auto px-10 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] transition-all flex items-center justify-center gap-3 active:scale-95 border-2 ${
                 step === 1 ? 'hidden' : 'border-slate-200 text-slate-400 hover:border-brand-primary hover:text-brand-primary cursor-pointer'
               }`}
             >
                <ArrowLeft className="w-3 h-3" /> Previous
             </button>
             
             <button 
               onClick={() => {
                 if (step === 2) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!formData.fullName || !formData.email) {
                       alert("Please fill in your name and email to continue.");
                       return;
                    }
                    if (!emailRegex.test(formData.email)) {
                       alert("Please enter a valid email address.");
                       return;
                    }
                 }
                 setStep(prev => Math.min(4, prev + 1));
               }}
               className="w-full sm:w-auto bg-brand-primary text-white px-8 sm:px-16 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-xl shadow-brand-primary/20 transition-all active:scale-95 cursor-pointer"
             >
               {step === 1 ? 'Next: Enter Details' : 'Review Appointment'}
             </button>
          </div>
        )}
      </div>
    </main>
  );
};



const Hero = ({ onBook }: { onBook: () => void }) => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-20 overflow-hidden bg-[#0a1a1f] text-white">
      {/* Background Image - stones and flowers as seen in request */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center mix-blend-overlay"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop")' }}
      ></div>
      
      {/* Decorative center stone stack simulation */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20">
         <img 
           src="https://images.unsplash.com/photo-1536627217140-7984cd1239bf?q=80&w=2000&auto=format&fit=crop" 
           alt="Zen Stones" 
           className="w-full h-full object-contain scale-150 blur-sm" 
         />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="text-4xl sm:text-6xl md:text-8xl font-serif mb-8 leading-[1.1] tracking-tight"
        >
          Your Sanctuary for<br />Healing & Renewal
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-2xl font-light mb-12 opacity-80 max-w-3xl mx-auto leading-relaxed"
        >
          Experience the art of massage and bodywork in a tranquil oasis designed for your well-being.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          onClick={onBook}
          className="bg-white text-brand-dark px-12 py-5 rounded-full text-lg font-semibold hover:bg-opacity-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] cursor-pointer"
        >
          Book an Appointment
        </motion.button>

        <div 
          className="mt-24 animate-bounce cursor-pointer flex flex-col items-center gap-3 opacity-40 hover:opacity-100 transition-opacity"
          onClick={() => {
            const el = document.getElementById('services');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
           <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Explore More</span>
           <ChevronDown className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
};

const ServicesPage = ({ onBook, onExploreServices }: { onBook: (service?: string) => void, onExploreServices: () => void }) => {
  const services = SERVICES;

  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.7]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=1974&auto=format&fit=crop")' }}
        ></div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white opacity-80">Holistic Sanctuary</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif mb-8 leading-[1.05] tracking-tight"
          >
            Wellness Offerings
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl font-light opacity-90 max-w-3xl mx-auto leading-relaxed"
          >
            A curated collection of restorative therapies designed to reconnect mind, body, and spirit within our tranquil oasis.
          </motion.p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {services.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-6 group"
              >
                <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-lg">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-2xl font-serif text-brand-dark">{item.name}</h3>
                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">${item.price} / {item.duration}</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed text-sm">
                    {item.description}
                  </p>
                  <button onClick={() => onBook(item.name)} className="w-full py-4 border border-slate-100 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer">
                    Book This Service
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Featured Service: Hot Stone */}
          <div className="mt-24 max-w-2xl mx-auto">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="space-y-8 text-center"
             >
                <div className="relative rounded-[3rem] overflow-hidden aspect-[16/10] shadow-2xl">
                   <img 
                     src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
                     alt="Hot Stone Massage" 
                     className="w-full h-full object-cover"
                   />
                </div>
                <div className="space-y-4">
                   <h3 className="text-3xl font-serif">Hot Stone Massage</h3>
                   <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] block">$180 / 90 min</span>
                   <p className="text-slate-500 text-sm max-w-lg mx-auto">
                     Heated Himalayan salt stones melt away tension, gently exfoliate, and provide deep warmth to the musculature.
                   </p>
                   <button onClick={() => onBook("Hot Stone Massage")} className="bg-brand-primary text-white px-12 py-4 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-lg shadow-brand-primary/20 transition-all active:scale-95 cursor-pointer">
                      Book This Service
                   </button>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-brand-secondary/30 flex flex-col items-center text-center px-6 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
         <h2 className="text-5xl md:text-7xl font-serif mb-8 max-w-4xl tracking-tight leading-[1.1]">Begin Your Journey to Stillness</h2>
         <p className="text-slate-500 max-w-2xl mx-auto mb-16 text-xl font-light leading-relaxed">We invite you to step away from the noise and rediscover the rhythm of your own breath. Your oasis is waiting.</p>
         
         <div className="flex flex-col sm:flex-row gap-6">
            <button onClick={() => onBook()} className="bg-brand-primary text-white px-14 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-[0_20px_50px_rgba(187,107,217,0.3)] transition-all active:scale-95 cursor-pointer">
               Book Your Experience
            </button>
            <button onClick={onExploreServices} className="bg-white border border-slate-200 text-slate-800 px-14 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all shadow-sm active:scale-95 cursor-pointer">
               Explore Services
            </button>
         </div>
      </section>
    </main>
  );
};

const AboutPage = ({ onBook, onExploreServices }: { onBook: (service?: string) => void, onExploreServices: () => void }) => {
  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.9]"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop")' }}
        ></div>
        <div className="relative z-10 text-center text-brand-dark px-6 max-w-4xl pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full w-fit mx-auto mb-8 shadow-sm border border-white"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary">Our Philosophy</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif mb-8 leading-[1.05] tracking-tight"
          >
            Healing Through<br />Intentional Touch
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl font-light opacity-80 max-w-3xl mx-auto leading-relaxed"
          >
            Experience the art of massage and bodywork in a tranquil oasis designed for your well-being.
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2">
             <div className="relative rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group">
                <img 
                   src="https://images.unsplash.com/photo-1536627217140-7984cd1239bf?q=80&w=2000&auto=format&fit=crop" 
                   alt="Zen Stones" 
                   className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-110"
                />
             </div>
          </div>
          
          <div className="lg:w-1/2 space-y-10">
             <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] tracking-tight">The Mission of Willow Blossom Oasis</h2>
             <div className="space-y-8 text-slate-500 leading-relaxed text-lg">
                <p>
                   In the quiet corners of our studio, time slows down. Willow Blossom Oasis was born from a simple yet profound realization: that true wellness isn't found in a frantic search for health, but in the intentional creation of space.
                </p>
                <p>
                   We believe that your body is a storyteller, carrying the weight of daily stressors, deadlines, and digital noise. Our mission is to translate that tension into tranquility through expert bodywork and a holistically curated environment that feels like a digital 'exhale'.
                </p>
                <p>
                   Every element of our space—from the rhythmic flow of our treatments to the tactile softness of our linens—is designed to guide you toward a state of complete decompression.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Founder Profile Section */}
      <section className="py-32 bg-brand-secondary/50">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row gap-20 items-center">
              <div className="md:w-1/3 text-center space-y-8">
                 <div className="w-72 h-72 mx-auto rounded-full overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.25)] border-[12px] border-white group">
                    <img 
                       src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
                       alt="Casandra Payne" 
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-3xl font-serif">Casandra Payne</h3>
                    <p className="text-[11px] uppercase tracking-[0.25em] font-bold text-slate-400 max-w-[250px] mx-auto leading-relaxed">Massage Therapist and Cosmetologist</p>
                 </div>
              </div>
              
              <div className="md:w-2/3 bg-white p-10 md:p-20 rounded-[4rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] space-y-10 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-48 h-48 bg-brand-secondary rounded-bl-full -mr-24 -mt-24 group-hover:scale-110 transition-transform duration-1000 ease-out opacity-50"></div>
                 
                 <div className="space-y-8 text-slate-600 leading-[1.8] text-lg z-10 relative">
                    <p>
                       Hi, I'm Casandra Payne, a dedicated and passionate professional with over 20 years of customer service experience and a strong background in the wellness and beauty industries. As a <strong className="text-brand-dark">licensed massage therapist and cosmetologist</strong>, I specialize in helping clients feel their best through personalized care, whether it's through therapeutic massage, and overall wellness support.
                    </p>
                    <p>
                       With more than twenty <strong className="text-brand-dark">years in the healthcare industry</strong>, I bring a deep understanding of the body's needs, helping clients improve their well-being through targeted massage techniques. My experience includes working at Severance Chiropractic, Les Amis Salon & Spa, Ritz Carlton, and Highland Wellness Center, where I have honed my skills in soft tissue assessment, pain relief techniques, and wellness maintenance.
                    </p>
                    <p className="font-semibold text-brand-dark italic bg-brand-secondary/30 p-6 rounded-2xl border-l-4 border-brand-primary">
                       Whether you're looking for relaxation, pain relief, or expert therapeutic care, I bring a personalized and professional approach to every client I serve. Let's work together to enhance your wellness and confidence!
                    </p>
                 </div>
                 
                 <div className="pt-10 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex text-brand-primary gap-1">
                       {[...Array(5)].map((_, i) => (
                         <svg key={i} className="w-6 h-6 fill-current drop-shadow-sm" viewBox="0 0 20 20">
                           <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                         </svg>
                       ))}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-300 text-center sm:text-right">licensed massage therapist and cosmetologist</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Guiding Pillars Section */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6 mb-24">
           <h2 className="text-5xl md:text-6xl font-serif tracking-tight">Our Guiding Pillars</h2>
           <p className="text-slate-400 text-xl font-light">The principles that shape every breath taken within our sanctuary.</p>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
           {[
             { title: "Organic Purity", icon: "🌱", desc: "We source only the finest cold-pressed oils and botanical extracts, ensuring that what touches your skin is as pure as nature intended.", color: "bg-[#fffafa]" },
             { title: "Mindful Presence", icon: "🧘", desc: "Our practitioners are trained not just in technique, but in the art of presence. Every session is a collaborative meditation between therapist and guest.", color: "bg-[#f8faff]" },
             { title: "Curated Serenity", icon: "✨", desc: "From acoustic soundscapes to temperature-controlled linens, every sensory detail is optimized for total neurological decompression.", color: "bg-[#f8fff8]" }
           ].map((pillar, i) => (
             <div key={i} className={`${pillar.color} p-16 rounded-[4rem] space-y-8 text-left hover:-translate-y-4 transition-all duration-700 shadow-sm border border-black/5 group`}>
                <div className="text-5xl group-hover:scale-125 transition-transform duration-500 origin-left inline-block">{pillar.icon}</div>
                <h3 className="text-3xl font-serif">{pillar.title}</h3>
                <p className="text-slate-500 leading-relaxed text-base opacity-90">{pillar.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-brand-secondary/30 flex flex-col items-center text-center px-6 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
         <h2 className="text-5xl md:text-7xl font-serif mb-8 max-w-4xl tracking-tight leading-[1.1]">Begin Your Journey to Stillness</h2>
         <p className="text-slate-500 max-w-2xl mx-auto mb-16 text-xl font-light leading-relaxed">We invite you to step away from the noise and rediscover the rhythm of your own breath. Your oasis is waiting.</p>
         
         <div className="flex flex-col sm:flex-row gap-6">
            <button onClick={() => onBook()} className="bg-brand-primary text-white px-14 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-[0_20px_50px_rgba(187,107,217,0.3)] transition-all active:scale-95 cursor-pointer">
               Book Your Experience
            </button>
            <button onClick={onExploreServices} className="bg-white border border-slate-200 text-slate-800 px-14 py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all shadow-sm active:scale-95 cursor-pointer">
               Explore Services
            </button>
         </div>
      </section>
    </main>
  );
};

const Services = ({ onBook }: { onBook: (service?: string) => void }) => {
  const services = SERVICES.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="services" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-serif">Therapeutic Offerings</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">Specialized treatments for your unique journey toward wellness.</p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-1 space-y-4">
                <h3 className="text-2xl font-serif">{service.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="pt-2">
                  <button onClick={() => onBook(service.name)} className="text-brand-primary text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-4 transition-all w-fit cursor-pointer">
                    Book Now <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center">
           <button onClick={() => onBook()} className="bg-brand-primary text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:opacity-90 shadow-lg shadow-brand-primary/20 transition-all active:scale-95 cursor-pointer">
             Explore All Services
           </button>
        </div>
      </div>
    </section>
  );
};

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      text: "I love Willow Blossom Oasis! I get regular massages with Cassandra and it has helped ease my aches and pains tremendously! I highly recommend her to anyone who needs a professional massage.",
      author: "Elena Richardson",
      role: "Frequent Guest",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
    },
    {
      text: "Cassandra is a true healer. Her deep tissue massage completely transformed my chronic shoulder tension. The environment she's created is pure peace.",
      author: "David Miller",
      role: "Monthly Member",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop"
    },
    {
      text: "The best massage experience I've had in years. Holistic, professional, and deeply restorative. I leaves feeling like a new person every single time.",
      author: "Sophia Chen",
      role: "Wellness Enthusiast",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-32 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="relative h-[400px] md:h-[350px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
               key={currentIndex}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.6 }}
               className="space-y-12 absolute inset-0 flex flex-col items-center justify-center"
            >
              <blockquote className="text-3xl md:text-4xl font-serif italic text-slate-800 leading-snug">
                "{testimonials[currentIndex].text}"
              </blockquote>
              
              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg ring-4 ring-brand-secondary">
                   <img 
                     src={testimonials[currentIndex].image} 
                     alt={testimonials[currentIndex].author} 
                     className="w-full h-full object-cover"
                   />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-medium not-italic">{testimonials[currentIndex].author}</h4>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center space-x-2 mt-8">
           {testimonials.map((_, idx) => (
             <button
               key={idx}
               onClick={() => setCurrentIndex(idx)}
               className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-brand-primary w-6' : 'bg-slate-200 hover:bg-slate-300'}`}
             ></button>
           ))}
        </div>
      </div>
    </section>
  );
};

const VisitUs = () => {
  return (
    <section id="location" className="py-24 bg-brand-secondary lg:bg-transparent">
       <div className="max-w-7xl mx-auto px-6">
         <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 min-h-[160px] sm:min-h-[300px] lg:min-h-[400px]">
               <img 
                 src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
                 alt="Spa Entrance" 
                 className="w-full h-full object-cover"
               />
            </div>
            
            <div className="lg:w-1/2 p-6 sm:p-12 lg:p-20 space-y-8 md:space-y-12 flex flex-col justify-center">
               <h2 className="text-3xl md:text-6xl">Visit Us</h2>
               
               <div className="space-y-8">
                  <div className="flex gap-4 group">
                     <div className="w-12 h-12 rounded-full bg-brand-secondary flex items-center justify-center text-brand-primary shrink-0 transition-colors group-hover:bg-brand-primary group-hover:text-white">
                        <MapPin className="w-6 h-6" />
                     </div>
                     <div className="space-y-1">
                        <p className="font-bold text-lg">Location</p>
                        <p className="text-slate-500">20 Walnut St, Suite C<br />Montgomery, NY 12549</p>
                     </div>
                  </div>
                  
                  <div className="flex gap-4 group">
                     <div className="w-12 h-12 rounded-full bg-brand-secondary flex items-center justify-center text-brand-primary shrink-0 transition-colors group-hover:bg-brand-primary group-hover:text-white">
                        <Clock className="w-6 h-6" />
                     </div>
                     <div className="space-y-1">
                        <p className="font-bold text-lg">Studio Hours</p>
                        <p className="text-slate-500">Mon - Fri: 9:00 AM - 7:00 PM<br />Sat: 10:00 AM - 4:00 PM</p>
                     </div>
                  </div>
               </div>
               
               <button 
                 onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=20+Walnut+St+Suite+C+Montgomery+NY+12549', '_blank')}
                 className="bg-brand-primary text-white w-fit px-10 py-4 rounded-full font-medium hover:opacity-90 transition-opacity flex items-center gap-2 cursor-pointer"
               >
                 Get Directions
               </button>
            </div>
         </div>
       </div>
    </section>
  );
};

const LocationPage = ({ onBook, onExploreStudio }: { onBook: () => void, onExploreStudio: () => void }) => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-32">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary">Visit Our Sanctuary</span>
              <h1 className="text-6xl md:text-8xl font-serif text-slate-800 leading-[1.1]">Find Your <br/> Oasis</h1>
            </div>
            <p className="text-slate-500 text-xl font-light leading-relaxed max-w-lg">
              Located in the serene heart of the city, our studio is a crafted sanctuary designed for your complete restoration and holistic peace.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <button 
                onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=20+Walnut+St+Suite+C+Montgomery+NY+12549', '_blank')}
                className="bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 shadow-lg shadow-brand-primary/20 transition-all cursor-pointer"
              >
                 Get Directions
              </button>
              <button 
                onClick={onExploreStudio}
                className="bg-white border border-slate-200 text-slate-800 px-10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all cursor-pointer underline underline-offset-8 decoration-slate-200"
              >
                 Explore Studio
              </button>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="relative"
          >
            <div className="aspect-[4/5] rounded-t-[20rem] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop" 
                alt="Spa Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Testimonial Overlay */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl shadow-slate-200/50 max-w-xs z-20 border border-slate-50"
            >
              <p className="font-serif italic text-slate-800 text-lg mb-4">"A true escape from the city noise."</p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-[1px] bg-brand-primary"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Local Guide</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Info Cards & Map Section */}
      <section className="bg-slate-50/50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Info Column */}
            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-100 space-y-10"
              >
                <h3 className="text-2xl font-serif text-slate-800">Our Studio</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-primary/5 rounded-xl flex items-center justify-center text-brand-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Address</span>
                      <p className="text-slate-600 text-sm leading-relaxed">20 Walnut St, Suite C<br/>Montgomery, NY 12549</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-primary/5 rounded-xl flex items-center justify-center text-brand-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Phone</span>
                      <p className="text-slate-600 text-sm">(216) 801-7666</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-primary/5 rounded-xl flex items-center justify-center text-brand-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Email</span>
                      <p className="text-slate-600 text-sm">willowoasismassage@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                   <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">Operating Hours</span>
                   <div className="space-y-2">
                     <div className="flex justify-between text-sm">
                       <span className="text-slate-500">Mon - Fri</span>
                       <span className="text-slate-800 font-medium font-mono">9:00 AM - 8:00 PM</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-slate-500">Saturday</span>
                       <span className="text-slate-800 font-medium font-mono">10:00 AM - 6:00 PM</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-slate-500">Sunday</span>
                       <span className="text-red-400 font-medium">Closed</span>
                     </div>
                   </div>
                </div>
              </motion.div>

              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-red-50/30 p-10 rounded-3xl border border-red-100/50 space-y-4"
              >
                <div className="flex items-center gap-3 text-red-800">
                  <Info className="w-5 h-5" />
                  <h4 className="font-bold uppercase tracking-widest text-[10px]">Arrival Info</h4>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Complimentary valet parking is available at the main entrance. Please take the elevator to the 4th floor; our oasis is located at the end of the hall, past the glass atrium.
                </p>
              </motion.div>
            </div>

            {/* Map Column */}
            <div className="lg:col-span-8 flex flex-col">
              <motion.div 
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.98 }}
                viewport={{ once: true }}
                className="bg-slate-200/50 rounded-[3rem] overflow-hidden flex-1 relative min-h-[500px] flex items-center justify-center p-12 group"
              >
                 {/* Mock Stylized Map */}
                 <div className="bg-white/80 backdrop-blur-sm p-4 rounded-full shadow-xl relative z-10 animate-bounce">
                    <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center text-white">
                      <Moon className="w-6 h-6 fill-current" />
                    </div>
                 </div>
                 
                 {/* Map Decorative Lines */}
                 <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="absolute top-1/4 left-0 w-full h-[1px] bg-slate-400 rotate-12"></div>
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-400 -rotate-6"></div>
                    <div className="absolute left-1/3 top-0 h-full w-[1px] bg-slate-400 rotate-12"></div>
                    <div className="absolute left-2/3 top-0 h-full w-[1px] bg-slate-400 -rotate-12"></div>
                 </div>

                 {/* Map Address Tab */}
                 <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl flex items-center justify-between z-20 border border-white/50">
                    <div>
                      <h4 className="font-serif text-slate-800 text-lg">Willow Blossom Oasis</h4>
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">20 Walnut St, Suite C</p>
                    </div>
                    <button 
                      onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=20+Walnut+St+Suite+C+Montgomery+NY+12549', '_blank')}
                      className="bg-black text-white px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Get Directions
                    </button>
                 </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stillness Feature Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-[700px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1512433012644-874bad657303?q=80&w=2070&auto=format&fit=crop" 
                alt="Stillness Space" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div 
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: 30 }}
               viewport={{ once: true }}
               className="space-y-10"
            >
              <div className="space-y-6">
                <h2 className="text-6xl font-serif text-slate-800 leading-tight">A Space Designed <br/> for Stillness</h2>
                <p className="text-slate-500 text-xl font-light leading-relaxed">
                   Every corner of Willow Blossom Oasis has been intentionally curated to facilitate your journey toward wellness. From our aromatherapy-infused reception to our soundproofed treatment rooms, silence and peace are our primary residents.
                </p>
              </div>

              <div className="flex gap-16">
                 <div>
                   <span className="block text-5xl font-serif text-slate-800 mb-2">12</span>
                   <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Private Suites</span>
                 </div>
                 <div className="w-[1px] h-16 bg-slate-100"></div>
                 <div>
                   <span className="block text-5xl font-serif text-slate-800 mb-2">0</span>
                   <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Distractions</span>
                 </div>
              </div>

              <div className="pt-6">
                 <button 
                  onClick={onBook}
                  className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all flex items-center gap-4 cursor-pointer"
                 >
                   Plan Your Visit <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
            alt="Contact Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-6 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
             <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
                <Mail className="w-6 h-6 text-white" />
             </div>
             <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">Get in Touch</h1>
             <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
               Your journey toward holistic tranquility begins with a single conversation. We are here to guide your path to wellness.
             </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Content */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-12 gap-20">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif text-slate-800">Connection Points</h2>
              <div className="w-12 h-1 bg-brand-primary/20"></div>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Phone</span>
                  <a href="tel:2168017666" className="text-2xl font-serif text-slate-800 hover:text-brand-primary transition-colors">(216) 801-7666</a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Email</span>
                  <a href="mailto:willowoasismassage@gmail.com" className="text-2xl font-serif text-slate-800 hover:text-brand-primary transition-colors truncate block max-w-xs md:max-w-none">
                    willowoasismassage@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-brand-primary/5 rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Location</span>
                  <p className="text-2xl font-serif text-slate-800">20 Walnut St, Suite C<br/>Montgomery, NY 12549</p>
                </div>
              </div>
            </div>

            {/* Special Support Card */}
            <motion.div 
               whileInView={{ opacity: 1, y: 0 }}
               initial={{ opacity: 0, y: 20 }}
               viewport={{ once: true }}
               className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 space-y-6"
            >
              <h3 className="text-xl font-serif text-slate-800">Concierge Support</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Experience personalized care from the moment you reach out. Our wellness concierges are dedicated to tailoring your oasis visit to your specific physical and mental needs.
              </p>
              <div className="flex items-center gap-3 text-brand-primary">
                 <ShieldCheck className="w-5 h-5" />
                 <span className="text-[10px] font-bold uppercase tracking-widest">Dedicated Wellness Advisor</span>
              </div>
            </motion.div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.04)] border border-slate-50"
            >
              <div className="mb-12">
                <h3 className="text-3xl font-serif text-slate-800 mb-4">Inquiry Sanctuary</h3>
                <p className="text-slate-500 font-light">Tell us your intentions, and we will begin crafting your path.</p>
              </div>

              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20 space-y-6"
                >
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-serif text-slate-800">Message Received</h4>
                  <p className="text-slate-500">Our team will reach out to you within 24 hours.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-brand-primary text-sm font-bold uppercase tracking-widest hover:underline"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Your full name"
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-primary/30 transition-colors text-slate-800"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Email</label>
                    <input 
                      required
                      type="email" 
                      placeholder="Your email address"
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-primary/30 transition-colors text-slate-800"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Subject</label>
                    <input 
                      type="text" 
                      placeholder="How can we help?"
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-primary/30 transition-colors text-slate-800"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                    <textarea 
                      rows={5}
                      placeholder="Share your intentions with us..."
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-primary/30 transition-colors text-slate-800 resize-none"
                    ></textarea>
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all flex items-center justify-center gap-4 cursor-pointer w-full md:w-auto disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          Send Message <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

const TestimonialsPage = ({ onBook, onExploreServices }: { onBook: () => void, onExploreServices: () => void }) => {
  const testimonials = [
    {
      name: "Michael K.",
      role: "Sports Therapy Recovery",
      content: "Finally found relief from years of lower back pain. The therapists here truly listen.",
      rating: 5,
      initials: "MK"
    },
    {
      name: "Sarah L.",
      role: "Prenatal Care",
      content: "The prenatal massage was exactly what I needed. The environment is so peaceful.",
      rating: 5,
      initials: "SL"
    },
    {
      name: "Julian T.",
      role: "Deep Tissue Therapy",
      content: "Professional, intuitive, and highly skilled. A true five-star sanctuary.",
      rating: 5,
      initials: "JT"
    }
  ];

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-50/50 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif text-slate-800"
          >
            Stories of <br/> Transformation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-xl font-light leading-relaxed max-w-2xl mx-auto"
          >
            Discover how Willow Blossom Oasis has helped our community find their center and reclaim their vitality through intentional, holistic bodywork.
          </motion.p>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="bg-white rounded-[3rem] p-12 md:p-24 shadow-2xl shadow-slate-200/50 border border-slate-50 relative overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop" 
                  alt="Rosie Simmons" 
                  className="w-full h-full object-cover rounded-full border-[12px] border-slate-50"
                />
                <div className="absolute inset-0 rounded-full border-2 border-brand-primary/20 -m-4"></div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-2xl md:text-3xl font-serif text-slate-800 leading-relaxed italic">
                "Oasis can describe a peaceful place in our everyday lives, and that is exactly what Cassandra creates for each client. The massage experience is thoughtfully tailored to my individual needs. It truly is my peaceful place in everyday life."
              </p>
              <div>
                <span className="block text-sm font-bold uppercase tracking-widest text-slate-800">Rosie Simmons</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Relief from Chronic Fatigue</span>
              </div>
            </div>
          </div>
          <Quote className="absolute top-10 right-10 w-40 h-40 text-slate-50 -z-0" />
        </motion.div>
      </section>

      {/* Testimonal Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 pb-40">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-slate-50 space-y-6"
            >
              <div className="flex gap-1 text-yellow-400">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-slate-600 font-serif leading-relaxed italic">"{t.content}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">{t.initials}</div>
                <div>
                  <span className="block text-xs font-bold text-slate-800">{t.name}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Wide Testimonial */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 rounded-[2.5rem] p-12 overflow-hidden flex flex-col md:flex-row items-center gap-12"
        >
          <div className="flex-1 space-y-6">
            <p className="text-3xl font-serif text-slate-800 leading-tight">
              "I have been a client of Willow Blossom Oasis for three years now and I enjoy monthly relaxation massages. Cassandra is extremely professional. I highly recommend her!"
            </p>
            <div className="flex items-center gap-4">
               <img 
                 src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
                 alt="Cassie Arnold" 
                 className="w-12 h-12 rounded-full object-cover"
               />
               <div>
                  <span className="block text-sm font-bold text-slate-800">Cassie Arnold</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Customer</span>
               </div>
            </div>
          </div>
          <div className="flex items-center gap-10">
             <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-50 flex-1 min-w-[300px]">
               <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-slate-600 font-serif leading-relaxed italic mb-8">"The aromatherapy integration makes every visit a multi-sensory delight."</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">DA</div>
                  <div>
                    <span className="block text-xs font-bold text-slate-800">David A.</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">Holistic Wellness</span>
                  </div>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Journey to Stillness Section */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
           <h2 className="text-5xl md:text-6xl font-serif text-slate-800">Begin Your Journey to <br/> Stillness</h2>
           <p className="text-slate-500 text-lg max-w-xl mx-auto font-light leading-relaxed">
             We invite you to step away from the noise and rediscover the rhythm of your own breath. Your oasis is waiting.
           </p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <button 
                onClick={onBook}
                className="bg-brand-primary text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-brand-primary/20"
              >
                Book Your Experience
              </button>
              <button 
                onClick={onExploreServices}
                className="bg-white border border-slate-100 text-slate-800 px-12 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-slate-50 transition-all cursor-pointer"
              >
                Explore Services
              </button>
           </div>
        </div>
      </section>
    </main>
  );
};

const Footer = ({ setCurrentPage }: { setCurrentPage: (page: 'home' | 'about' | 'services' | 'location' | 'contact' | 'testimonials' | 'booking') => void }) => {
  return (
    <footer id="contact" className="pt-16 md:pt-24 pb-8 md:pb-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 border-b border-slate-200 pb-12 md:pb-20">
          {/* Logo Section */}
          <div className="space-y-4 md:space-y-6">
            <div 
              className="flex items-center gap-3 cursor-pointer w-fit"
              onClick={() => setCurrentPage('home')}
            >
              <img src={LOGO_URL} alt="Willow Blossom Oasis logo" className="h-12 sm:h-14 md:h-16 w-auto object-contain" />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 italic max-w-xs leading-relaxed">
              Dedicated to the art of holistic recovery and the science of deep relaxation.
            </p>
          </div>
          
          {/* Explore Links */}
          <div className="space-y-4 md:space-y-6">
             <h4 className="text-slate-800 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Explore</h4>
             <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-slate-500">
               <li><button onClick={() => setCurrentPage('services')} className="hover:text-brand-primary transition-colors cursor-pointer">Services</button></li>
               <li><button onClick={() => setCurrentPage('about')} className="hover:text-brand-primary transition-colors cursor-pointer">About</button></li>
               <li><button onClick={() => setCurrentPage('location')} className="hover:text-brand-primary transition-colors cursor-pointer">Location</button></li>
               <li><button onClick={() => setCurrentPage('contact')} className="hover:text-brand-primary transition-colors cursor-pointer">Contact</button></li>
               <li><button onClick={() => setCurrentPage('testimonials')} className="hover:text-brand-primary transition-colors cursor-pointer">Testimonials</button></li>
             </ul>
          </div>
          
          {/* Contact Section */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4 md:space-y-6">
            <h4 className="text-slate-800 font-bold uppercase tracking-widest text-[10px] sm:text-xs">Contact us</h4>
            
            {/* Contact Info */}
            <div className="space-y-3 sm:space-y-4">
               <a href="tel:2168017666" className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-500 hover:text-brand-primary transition-colors">
                 <Phone className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" /> 
                 <span>(216) 801-7666</span>
               </a>
               <a href="mailto:willowblossommassage@gmail.com" className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-500 hover:text-brand-primary transition-colors break-all sm:break-normal">
                 <Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" /> 
                 <span className="truncate sm:truncate">willowblossommassage@gmail.com</span>
               </a>
               <div className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-slate-500">
                 <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                 <span className="leading-relaxed">20 Walnut St, Suite C<br />Montgomery, NY 12549</span>
               </div>
            </div>
            
            {/* Social Icons Below */}
            <div className="flex items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
               {[Instagram, Facebook, Twitter].map((Icon, i) => (
                 <a key={i} href="#" className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-sm hover:shadow-md flex-shrink-0">
                   <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                 </a>
               ))}
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="pt-6 md:pt-8 text-center text-[8px] sm:text-[9px] md:text-[10px] text-slate-400 uppercase tracking-widest font-medium">
          © 2024 Willow Blossom Oasis. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// --- App Root ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'services' | 'location' | 'contact' | 'testimonials' | 'booking'>('home');
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);

  const handleBook = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setCurrentPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    // Check if we are returning from Stripe
    const query = new URLSearchParams(window.location.search);
    if (query.get('success') || query.get('canceled')) {
      setCurrentPage('booking');
    }

    // Global error listener for debugging
    const handleError = (event: ErrorEvent) => {
      console.error('GLOBAL ERROR:', event.error);
      // Only alert if it's related to our payment/app logic to avoid noise
      if (event.message?.includes('Stripe') || event.message?.includes('fetch')) {
        alert(`Unexpected Error: ${event.message}`);
      }
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onBook={handleBook} />
            <Services onBook={handleBook} />
            <Testimonial />
            <VisitUs />
          </motion.div>
        )}
        {currentPage === 'about' && (
          <motion.div
            key="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AboutPage onBook={handleBook} onExploreServices={() => setCurrentPage('services')} />
          </motion.div>
        )}
        {currentPage === 'services' && (
          <motion.div
            key="services"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ServicesPage onBook={handleBook} onExploreServices={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          </motion.div>
        )}
        {currentPage === 'location' && (
          <motion.div
            key="location"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LocationPage onBook={() => handleBook()} onExploreStudio={() => setCurrentPage('about')} />
          </motion.div>
        )}
        {currentPage === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ContactPage />
          </motion.div>
        )}
        {currentPage === 'testimonials' && (
          <motion.div
            key="testimonials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TestimonialsPage onBook={() => handleBook()} onExploreServices={() => setCurrentPage('services')} />
          </motion.div>
        )}
        {currentPage === 'booking' && (
          <motion.div
            key="booking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <BookingPage initialService={selectedService} setSelectedServiceGlobal={setSelectedService} />
          </motion.div>
        )}
      </AnimatePresence>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

