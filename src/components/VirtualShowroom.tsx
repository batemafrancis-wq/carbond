import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Info, X, Zap, Shield, Eye } from 'lucide-react';
import { inventory } from '../data/inventory';

interface VirtualShowroomProps {
  darkMode: boolean;
  scrollToSection: (id: string) => void;
}

const hotspots = [
  { id: 'h1', x: 15, y: 55, carId: 'car-001', label: 'Toyota Land Cruiser Prado' },
  { id: 'h2', x: 38, y: 48, carId: 'car-002', label: 'Mercedes GLE 450' },
  { id: 'h3', x: 62, y: 52, carId: 'car-003', label: 'BMW X5 xDrive40i' },
  { id: 'h4', x: 82, y: 45, carId: 'car-004', label: 'Volvo XC90 Recharge' },
  { id: 'h5', x: 50, y: 72, carId: 'car-005', label: 'VW Touareg R-Line' },
];

const formatPrice = (p: number) => 
  new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(p);

export default function VirtualShowroom({ darkMode, scrollToSection }: VirtualShowroomProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const activeCar = activeHotspot
    ? inventory.find(c => c.id === hotspots.find(h => h.id === activeHotspot)?.carId)
    : null;

  return (
    <section id="showroom" className={`py-24 relative overflow-hidden ${darkMode ? '' : 'bg-white'}`} ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <Eye size={13} className="text-green-400" />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">360° Virtual Showroom</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Walk Through Our <span className="gradient-text">Bond</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Explore our physical lot virtually. Click the glowing hotspots above cars to view instant specs, pricing, and history reports.
          </p>
        </motion.div>

        {/* Virtual Tour Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`relative rounded-3xl overflow-hidden ${darkMode ? 'border border-green-500/20' : 'border border-green-200 shadow-xl'}`}
        >
          {/* Main Tour Image */}
          <div className="relative aspect-video">
            <img
              src="https://images.pexels.com/photos/17632052/pexels-photo-17632052.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
              alt="360 Virtual Showroom"
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 ${darkMode ? 'bg-slate-900/50' : 'bg-white/20'}`} />

            {/* Grid scan overlay */}
            <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

            {/* Hotspots */}
            {hotspots.map((hotspot) => (
              <div
                key={hotspot.id}
                className="absolute z-20 cursor-pointer"
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: 'translate(-50%, -50%)' }}
                onClick={() => setActiveHotspot(activeHotspot === hotspot.id ? null : hotspot.id)}
              >
                {/* Pulse ring */}
                <div className="relative">
                  <div className="hotspot w-6 h-6 rounded-full bg-green-500 border-2 border-white shadow-lg flex items-center justify-center">
                    <MapPin size={12} className="text-white" fill="white" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
                </div>

                {/* Label tooltip */}
                <div className={`absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-semibold pointer-events-none transition-opacity ${
                  activeHotspot === hotspot.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                } ${darkMode ? 'glass text-white' : 'bg-white/90 text-slate-800 shadow-md'}`}>
                  {hotspot.label}
                </div>
              </div>
            ))}

            {/* Tour Controls */}
            <div className="absolute bottom-4 right-4 flex gap-2 z-20">
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="px-3 py-2 glass rounded-xl text-xs text-white font-semibold hover:bg-white/20 transition-all flex items-center gap-1.5"
              >
                ⛶ Fullscreen
              </button>
              <button className="px-3 py-2 glass rounded-xl text-xs text-white font-semibold hover:bg-white/20 transition-all flex items-center gap-1.5">
                <Zap size={12} className="text-green-400" />
                VR Mode
              </button>
            </div>

            {/* Top left info */}
            <div className="absolute top-4 left-4 glass px-3 py-2 rounded-xl text-xs text-white z-20">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-semibold">AutoBond Kampala — Live Showroom</span>
              </div>
            </div>

            {/* Hotspot info panel */}
            <AnimatePresence>
              {activeCar && activeHotspot && (
                <motion.div
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute top-4 right-4 w-72 glass rounded-2xl p-4 z-30 border border-green-500/30"
                >
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="absolute top-3 right-3 text-white/60 hover:text-white"
                  >
                    <X size={14} />
                  </button>

                  <img src={activeCar.image} alt={activeCar.model}
                    className="w-full h-32 object-cover rounded-xl mb-3" />

                  <div className="space-y-2">
                    <div>
                      <h4 className="text-white font-bold text-sm">{activeCar.year} {activeCar.make} {activeCar.model}</h4>
                      <p className="text-green-400 text-xs">{activeCar.category} · {activeCar.condition}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/10 rounded-lg p-2 text-center">
                        <p className="text-xs text-white/60">Mileage</p>
                        <p className="text-xs font-bold text-white">{activeCar.mileage.toLocaleString()} km</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-2 text-center">
                        <p className="text-xs text-white/60">Engine</p>
                        <p className="text-xs font-bold text-white">{activeCar.horsepower} HP</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-white/60">Price</p>
                        <p className="text-sm font-bold text-green-400">{formatPrice(activeCar.price)}</p>
                      </div>
                      <button
                        onClick={() => scrollToSection('inventory')}
                        className="px-3 py-1.5 bg-green-500 hover:bg-green-400 text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        Full Details →
                      </button>
                    </div>

                    {/* History */}
                    <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                      <Shield size={12} className="text-green-400" />
                      <span className="text-xs text-white/70">Verified History Report Available</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom controls */}
          <div className={`px-6 py-4 flex items-center gap-4 ${darkMode ? 'bg-slate-900/80' : 'bg-white/90'} border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
            <Info size={15} className="text-green-500 flex-shrink-0" />
            <p className="text-xs flex-1" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
              Click the <span className="text-green-400 font-semibold">green hotspot pins</span> to view car details, pricing, and history reports. 
              Use arrow keys or drag to navigate the showroom floor.
            </p>
            <div className="flex gap-2">
              {hotspots.map((h) => (
                <button
                  key={h.id}
                  onClick={() => setActiveHotspot(h.id)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${activeHotspot === h.id ? 'bg-green-500 scale-125' : 'bg-slate-500 hover:bg-green-400'}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature callouts below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            { icon: '📍', title: 'Interactive Hotspots', desc: 'Click glowing pins above cars for instant specs, history, and pricing.' },
            { icon: '🔍', title: 'X-Ray View Mode', desc: 'Toggle mechanical view to see drivetrain and engine internals.' },
            { icon: '📱', title: 'VR Compatible', desc: 'Put on your VR headset for a fully immersive showroom walkthrough.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className={`p-5 rounded-2xl ${darkMode ? 'glass border border-green-500/10' : 'bg-white border border-green-100 shadow-sm'}`}
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h4 className="font-bold mb-1.5 text-sm" style={{ color: darkMode ? 'white' : '#0f172a' }}>{item.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
