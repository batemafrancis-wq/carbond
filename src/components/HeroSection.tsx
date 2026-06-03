import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Play, Zap, Shield, Award } from 'lucide-react';

interface HeroSectionProps {
  darkMode: boolean;
  scrollToSection: (id: string) => void;
}

const heroImages = [
  {
    url: 'https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
    title: 'White Performance',
    sub: 'Sports Car',
  },
  {
    url: 'https://images.pexels.com/photos/33345486/pexels-photo-33345486.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
    title: 'Maserati Elegance',
    sub: 'Gran Turismo',
  },
  {
    url: 'https://images.pexels.com/photos/5050535/pexels-photo-5050535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
    title: 'Supercar Collection',
    sub: 'Premium Fleet',
  },
];

const stats = [
  { value: '500+', label: 'Cars in Stock', icon: '🚗' },
  { value: '12+', label: 'Years Experience', icon: '⭐' },
  { value: '2,400+', label: 'Happy Clients', icon: '😊' },
  { value: '98%', label: 'Satisfaction Rate', icon: '✅' },
];

const badges = [
  { icon: <Zap size={14} />, label: 'Instant Finance' },
  { icon: <Shield size={14} />, label: 'Verified History' },
  { icon: <Award size={14} />, label: 'Quality Certified' },
];

export default function HeroSection({ darkMode, scrollToSection }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: darkMode ? '#030712' : '#f0f9f4' }}
    >
      {/* Background Images with Parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        {heroImages.map((img, i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: i === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover"
              style={{
                transform: `perspective(1000px) rotateX(${mousePos.y * 0.2}deg) rotateY(${mousePos.x * 0.2}deg) scale(1.05)`,
                transition: 'transform 0.3s ease',
              }}
            />
            <div className={`absolute inset-0 ${darkMode
              ? 'bg-gradient-to-r from-[#030712]/95 via-[#030712]/70 to-[#030712]/40'
              : 'bg-gradient-to-r from-white/90 via-white/60 to-white/20'
            }`} />
          </motion.div>
        ))}
      </motion.div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      {/* Green accent glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-green-500/8 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center"
        style={{ opacity }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-green-500/20">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-green-400 tracking-widest uppercase">
                  Uganda's #1 Car Bond
                </span>
              </div>
            </motion.div>

            {/* Hero Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="section-title mb-6"
              style={{ color: darkMode ? 'white' : '#0f172a' }}
            >
              Drive Your
              <br />
              <span className="gradient-text">Dream Car</span>
              <br />
              Home Today
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base sm:text-lg mb-8 max-w-xl leading-relaxed"
              style={{ color: darkMode ? '#94a3b8' : '#475569' }}
            >
              Kampala's premium car bond featuring 500+ verified vehicles. 
              Transparent pricing, instant finance, and a 360° virtual showroom experience.
            </motion.p>

            {/* Feature badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {badges.map((b, i) => (
                <div key={i} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                  darkMode ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-green-50 text-green-700 border border-green-200'
                }`}>
                  <span className="text-green-500">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <button onClick={() => scrollToSection('inventory')} className="btn-primary text-base">
                Explore 3D Inventory
                <span>→</span>
              </button>
              <button onClick={() => scrollToSection('showroom')} className="btn-secondary text-base">
                360° Virtual Tour
              </button>
              <button
                onClick={() => setIsVideoOpen(true)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all ${
                  darkMode ? 'text-white/70 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                  <Play size={14} className="text-green-400 ml-0.5" fill="currentColor" />
                </div>
                Watch Tour
              </button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className={`rounded-2xl p-4 text-center ${darkMode ? 'glass' : 'bg-white/80 border border-green-100 shadow-sm'}`}
                whileHover={{ scale: 1.04 }}
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-xl font-900 text-green-500" style={{ fontWeight: 800 }}>{stat.value}</div>
                <div className="text-xs mt-0.5" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1 rounded-full transition-all ${
              i === currentSlide ? 'bg-green-500 w-8' : 'bg-white/30 w-4'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('inventory')}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#94a3b8' }}>Scroll</span>
        <ChevronDown size={20} className="text-green-400" />
      </motion.button>

      {/* Video Modal */}
      {isVideoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center modal-overlay"
          onClick={() => setIsVideoOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full max-w-4xl mx-4 glass rounded-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70"
            >
              ✕
            </button>
            <div className="p-6 text-center">
              <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl flex flex-col items-center justify-center gap-4 relative overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-20" />
                <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                  <Play size={36} className="text-green-400 ml-2" fill="currentColor" />
                </div>
                <p className="text-white/60 text-sm">AutoBond Kampala — Virtual Showroom Tour</p>
                <p className="text-white/40 text-xs">Connect your video file or YouTube embed URL to activate</p>
                <div className="mt-4 px-6 py-3 glass rounded-xl text-xs text-slate-400 font-mono">
                  📁 Drop video.mp4 or paste YouTube URL in src/data/inventory.ts
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
