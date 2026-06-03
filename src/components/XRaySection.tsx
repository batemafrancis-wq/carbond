import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Droplets, Wind, Settings, Eye } from 'lucide-react';

interface XRaySectionProps {
  darkMode: boolean;
}

const engineParts = [
  { id: 'engine', label: 'Engine Block', x: 42, y: 35, icon: '🔥', desc: '3.0L Inline-6 Turbo — 367 HP, 500 Nm torque' },
  { id: 'trans', label: 'Transmission', x: 58, y: 45, icon: '⚙️', desc: '9G-TRONIC Automatic — Smooth 9-speed shifts' },
  { id: 'brakes', label: 'Brake System', x: 20, y: 55, icon: '🛑', desc: 'Ventilated disc brakes front/rear with ABS' },
  { id: 'suspension', label: 'Air Suspension', x: 78, y: 55, icon: '🔩', desc: 'Adaptive air suspension with 5 ride modes' },
  { id: 'battery', label: 'EQ Boost Battery', x: 62, y: 65, icon: '⚡', desc: '48V mild-hybrid system for better efficiency' },
  { id: 'exhaust', label: 'Exhaust', x: 30, y: 70, icon: '💨', desc: 'Sport exhaust system with active flaps' },
];

const specCategories = [
  {
    title: 'Performance',
    icon: <Zap size={16} className="text-yellow-400" />,
    specs: [
      { name: 'Power Output', value: '367 HP', bar: 73 },
      { name: 'Torque', value: '500 Nm', bar: 62 },
      { name: '0-100 km/h', value: '5.6s', bar: 80 },
      { name: 'Top Speed', value: '250 km/h', bar: 83 },
    ]
  },
  {
    title: 'Efficiency',
    icon: <Droplets size={16} className="text-blue-400" />,
    specs: [
      { name: 'City Fuel Use', value: '12.4L/100km', bar: 55 },
      { name: 'Highway', value: '8.1L/100km', bar: 72 },
      { name: 'CO2 Emissions', value: '214g/km', bar: 50 },
      { name: 'Tank Range', value: '680 km', bar: 68 },
    ]
  },
  {
    title: 'Comfort',
    icon: <Wind size={16} className="text-green-400" />,
    specs: [
      { name: 'Interior Space', value: '2,140L', bar: 85 },
      { name: 'Noise Level', value: '62 dB', bar: 90 },
      { name: 'Ride Quality', value: 'Excellent', bar: 95 },
      { name: 'Seating', value: '5 Adults', bar: 88 },
    ]
  },
];

export default function XRaySection({ darkMode }: XRaySectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<string | null>('engine');
  const [xrayMode, setXrayMode] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const activePart = engineParts.find(p => p.id === activeHotspot);

  return (
    <section className={`py-20 relative overflow-hidden ${darkMode ? '' : 'bg-slate-50'}`} ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <Eye size={13} className="text-green-400" />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">X-Ray Mode</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            See What's <span className="gradient-text">Under the Hood</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Toggle X-Ray mode to explore the mechanical innards of any vehicle. Click hotspots for instant spec data.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Spec panels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {specCategories.map((cat, ci) => (
              <div key={cat.title} className={`p-5 rounded-2xl ${darkMode ? 'glass border border-green-500/10' : 'bg-white border border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-2 mb-4">
                  {cat.icon}
                  <h4 className="font-bold text-sm" style={{ color: darkMode ? 'white' : '#0f172a' }}>{cat.title}</h4>
                </div>
                <div className="space-y-3">
                  {cat.specs.map((s, si) => (
                    <motion.div
                      key={s.name}
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: 0.3 + ci * 0.1 + si * 0.05 }}
                    >
                      <div className="flex justify-between text-xs mb-1">
                        <span style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>{s.name}</span>
                        <span className="font-bold text-green-500">{s.value}</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: 'rgba(34,197,94,0.12)' }}>
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400"
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${s.bar}%` } : {}}
                          transition={{ duration: 1.2, delay: 0.5 + ci * 0.1 + si * 0.05, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Center: X-Ray Car Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            {/* X-Ray Toggle */}
            <div className="flex justify-center mb-4">
              <button
                onClick={() => setXrayMode(!xrayMode)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  xrayMode
                    ? 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/30'
                    : darkMode ? 'border-green-500/30 text-green-400 hover:bg-green-500/10' : 'border-green-300 text-green-700 hover:bg-green-50'
                }`}
              >
                <Eye size={14} />
                {xrayMode ? 'X-Ray: ON' : 'X-Ray: OFF'}
              </button>
            </div>

            {/* Car image with hotspots */}
            <div className={`relative rounded-2xl overflow-hidden aspect-square border ${darkMode ? 'border-green-500/20 bg-slate-900' : 'border-green-200 bg-slate-50'}`}>
              <motion.img
                src={xrayMode
                  ? 'https://images.pexels.com/photos/8478201/pexels-photo-8478201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600'
                  : 'https://images.pexels.com/photos/33345486/pexels-photo-33345486.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600'
                }
                alt="X-Ray Car View"
                className="w-full h-full object-cover"
                animate={{ filter: xrayMode ? 'hue-rotate(120deg) saturate(0.5) brightness(0.7)' : 'none' }}
                transition={{ duration: 0.5 }}
              />

              {/* X-ray scan overlay */}
              {xrayMode && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(34,197,94,0.15) 0%, transparent 50%, rgba(0,255,136,0.1) 100%)',
                  }}
                />
              )}

              {/* Grid overlay for x-ray effect */}
              {xrayMode && (
                <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
              )}

              {/* Hotspots */}
              {engineParts.map(part => (
                <div
                  key={part.id}
                  className="absolute cursor-pointer z-20"
                  style={{ left: `${part.x}%`, top: `${part.y}%`, transform: 'translate(-50%, -50%)' }}
                  onClick={() => setActiveHotspot(part.id)}
                >
                  <motion.div
                    animate={{ scale: activeHotspot === part.id ? 1.3 : 1 }}
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs border-2 ${
                      activeHotspot === part.id
                        ? 'border-green-400 bg-green-500 shadow-lg shadow-green-500/50'
                        : 'border-green-500/60 bg-green-500/20'
                    }`}
                  >
                    <span className="text-[8px]">●</span>
                  </motion.div>
                  {activeHotspot === part.id && (
                    <div className="absolute w-16 h-px bg-green-500/50 top-1/2" style={{ left: '100%' }} />
                  )}
                </div>
              ))}

              {/* Mode label */}
              <div className="absolute top-3 left-3 glass px-2 py-1 rounded-lg">
                <span className="text-xs font-bold" style={{ color: xrayMode ? '#22c55e' : 'white' }}>
                  {xrayMode ? '🔬 X-RAY MODE' : '📷 STANDARD'}
                </span>
              </div>
            </div>

            {/* Active part info */}
            {activePart && (
              <motion.div
                key={activePart.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-4 rounded-xl ${darkMode ? 'glass border border-green-500/20' : 'bg-white border border-green-200 shadow-sm'}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{activePart.icon}</span>
                  <h4 className="font-bold text-sm text-green-500">{activePart.label}</h4>
                </div>
                <p className="text-xs" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>{activePart.desc}</p>
              </motion.div>
            )}
          </motion.div>

          {/* Right: Parts list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <h4 className="font-bold text-sm mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
              Component Explorer
            </h4>
            {engineParts.map((part, i) => (
              <motion.button
                key={part.id}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
                onClick={() => setActiveHotspot(part.id)}
                className={`w-full text-left p-4 rounded-xl transition-all border ${
                  activeHotspot === part.id
                    ? 'border-green-500 bg-green-500/10 shadow-sm shadow-green-500/20'
                    : darkMode ? 'border-slate-800 glass hover:border-green-500/30' : 'border-slate-200 bg-white hover:border-green-300 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{part.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold mb-0.5" style={{ color: darkMode ? 'white' : '#0f172a' }}>{part.label}</p>
                    <p className="text-xs truncate" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{part.desc}</p>
                  </div>
                  {activeHotspot === part.id && (
                    <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                  )}
                </div>
              </motion.button>
            ))}

            {/* CTA */}
            <div className={`mt-4 p-4 rounded-xl ${darkMode ? 'bg-green-500/10 border border-green-500/20' : 'bg-green-50 border border-green-200'}`}>
              <div className="flex items-center gap-2 mb-2">
                <Settings size={14} className="text-green-500" />
                <p className="text-xs font-bold text-green-500">Request Full Inspection Report</p>
              </div>
              <p className="text-xs mb-3" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
                Get a detailed mechanical inspection report for any vehicle in our bond.
              </p>
              <button className="w-full py-2 rounded-lg bg-green-500 text-white text-xs font-bold hover:bg-green-400 transition-colors">
                Request Report → Free
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
