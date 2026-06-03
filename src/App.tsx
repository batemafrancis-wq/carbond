import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import InventorySection from './components/InventorySection';
import XRaySection from './components/XRaySection';
import VirtualShowroom from './components/VirtualShowroom';
import FinancingSection from './components/FinancingSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import { ArrowUp, Phone } from 'lucide-react';

const sections = ['home', 'inventory', 'showroom', 'financing', 'services', 'about'];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Apply dark/light mode to body
  useEffect(() => {
    document.body.style.background = darkMode ? '#030712' : '#f0f9f4';
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Scroll detection for active section
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const scrollY = window.scrollY + 200;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollY >= top && scrollY < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // Loading screen
  if (isLoading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#030712] z-50">
        {/* Animated rings */}
        <div className="relative w-32 h-32 mb-8">
          <div className="rotate-ring absolute inset-0 rounded-full border-2 border-transparent border-t-green-500 border-r-green-500/30" />
          <div className="rotate-ring-reverse absolute inset-3 rounded-full border-2 border-transparent border-b-green-400 border-l-green-400/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl">🚗</span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-black text-white mb-1" style={{ letterSpacing: '-0.03em' }}>
            Auto<span className="text-green-500">Bond</span>
          </h1>
          <p className="text-xs text-green-400 tracking-widest uppercase font-semibold">Kampala, Uganda</p>
          <div className="mt-6 flex gap-1.5 justify-center">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={darkMode ? '' : 'light-mode'} style={{ background: darkMode ? '#030712' : '#f0f9f4', minHeight: '100vh' }}>
      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(d => !d)}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Main Content */}
      <main>
        <HeroSection darkMode={darkMode} scrollToSection={scrollToSection} />

        {/* Features Strip */}
        <div className={`py-10 relative overflow-hidden ${darkMode ? 'bg-slate-900/50' : 'bg-white'} border-y ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { icon: '🔍', title: 'Verified History', desc: 'Full vehicle history and inspection reports on every car.' },
                { icon: '💳', title: 'Easy Finance', desc: 'Flexible financing through 5+ Ugandan banking partners.' },
                { icon: '🔄', title: 'Trade-In', desc: 'Get an instant valuation for your current vehicle.' },
                { icon: '🛡️', title: '90-Day Warranty', desc: 'All certified vehicles come with a 90-day mechanical warranty.' },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg ${darkMode ? 'bg-green-500/10' : 'bg-green-50'}`}>
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-0.5" style={{ color: darkMode ? 'white' : '#0f172a' }}>{f.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <InventorySection darkMode={darkMode} scrollToSection={scrollToSection} />
        <XRaySection darkMode={darkMode} />

        {/* Featured Car Banner */}
        <div className="relative py-16 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(https://images.pexels.com/photos/30570357/pexels-photo-30570357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/95 via-[#030712]/80 to-[#030712]/50" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <span className="badge badge-hot mb-4 inline-block">🔥 Featured This Week</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3" style={{ letterSpacing: '-0.03em' }}>
                2023 Mercedes-Benz
                <span className="gradient-text block">GLE 450 AMG Line</span>
              </h2>
              <p className="text-slate-300 text-sm mb-6">
                German engineering at its finest. Just 12,000km, fully loaded with every luxury option. 
                One owner, full service history.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToSection('inventory')}
                  className="btn-primary text-sm"
                >
                  View Details →
                </button>
                <button
                  onClick={() => scrollToSection('financing')}
                  className="btn-secondary text-sm"
                >
                  From UGX 6.5M/mo
                </button>
              </div>
            </div>
          </div>
        </div>

        <VirtualShowroom darkMode={darkMode} scrollToSection={scrollToSection} />
        <FinancingSection darkMode={darkMode} />
        <ServicesSection darkMode={darkMode} />

        {/* Testimonials Strip */}
        <div className={`py-16 overflow-hidden ${darkMode ? '' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl font-black mb-2" style={{ color: darkMode ? 'white' : '#0f172a' }}>
                What Our <span className="gradient-text">Clients Say</span>
              </h2>
              <p className="text-sm" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>2,400+ satisfied customers across Uganda</p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                {
                  name: 'Patrick Mugisha', role: 'Business Owner, Kampala',
                  text: 'Bought a Land Cruiser Prado and the experience was seamless. Transparent pricing, no hidden costs. Finance was approved in 2 days!',
                  rating: 5, car: 'Toyota Land Cruiser Prado 2022',
                },
                {
                  name: 'Christine Nalweyiso', role: 'Doctor, Entebbe',
                  text: 'The 360° virtual showroom helped me pick my Mercedes before even visiting the lot. The team was professional and the car was exactly as shown.',
                  rating: 5, car: 'Mercedes-Benz GLE 450',
                },
                {
                  name: 'Robert Ogen', role: 'NGO Director, Gulu',
                  text: 'Excellent service from the inspection team. They found issues with my trade-in and valued it fairly. Got a great deal on my BMW X5.',
                  rating: 5, car: 'BMW X5 xDrive40i',
                },
              ].map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-6 rounded-2xl ${darkMode ? 'glass border border-green-500/10' : 'bg-white border border-slate-200 shadow-sm'}`}
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <span key={s} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>"{t.text}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold" style={{ color: darkMode ? 'white' : '#0f172a' }}>{t.name}</p>
                      <p className="text-xs" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>{t.role}</p>
                    </div>
                    <span className="badge badge-new text-[10px]">{t.car.split(' ').slice(0, 2).join(' ')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <AboutSection darkMode={darkMode} />
      </main>

      <Footer darkMode={darkMode} />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        {/* WhatsApp */}
        <motion.a
          href="https://wa.me/256700123456"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center shadow-xl shadow-green-500/30 text-white text-xl"
          title="Chat on WhatsApp"
        >
          💬
        </motion.a>

        {/* Call */}
        <motion.a
          href="tel:+256700123456"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center shadow-xl shadow-green-500/30 text-white"
          title="Call Us"
        >
          <Phone size={20} />
        </motion.a>

        {/* Scroll to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl ${
                darkMode ? 'bg-slate-800 border border-slate-700 text-white' : 'bg-white border border-slate-200 text-slate-700 shadow-md'
              }`}
              title="Scroll to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
