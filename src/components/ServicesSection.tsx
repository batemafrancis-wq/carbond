import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wrench, Calendar, CheckCircle, Activity } from 'lucide-react';

interface ServicesSectionProps {
  darkMode: boolean;
}

const servicePackages = [
  {
    name: 'Basic Inspection',
    price: 'UGX 150,000',
    duration: '2-3 hours',
    icon: '🔍',
    features: ['Engine check', 'Brake inspection', 'Tire assessment', 'Fluid levels', 'Battery test', 'OBD scan'],
    color: '#22c55e',
  },
  {
    name: 'Full Service',
    price: 'UGX 450,000',
    duration: '1 day',
    icon: '⚙️',
    popular: true,
    features: ['Complete engine service', 'Transmission flush', 'AC service', 'Full brake overhaul', 'Wheel alignment', 'Body inspection', 'Interior detailing'],
    color: '#22c55e',
  },
  {
    name: 'Premium Detail',
    price: 'UGX 750,000',
    duration: '1-2 days',
    icon: '✨',
    features: ['Everything in Full Service', 'Paint correction', 'Ceramic coating', 'Interior deep clean', 'Engine bay detail', 'Window tinting', 'Warranty included'],
    color: '#f59e0b',
  },
];

const mechanicalParts = [
  { name: 'Engine', health: 92, status: 'Excellent', icon: '🔥' },
  { name: 'Transmission', health: 88, status: 'Good', icon: '⚙️' },
  { name: 'Brakes', health: 75, status: 'Fair', icon: '🛑' },
  { name: 'Suspension', health: 95, status: 'Excellent', icon: '🔩' },
  { name: 'Battery', health: 85, status: 'Good', icon: '⚡' },
  { name: 'Tires', health: 70, status: 'Needs Check', icon: '🔵' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'];

function getHealthColor(h: number) {
  if (h >= 90) return '#22c55e';
  if (h >= 75) return '#f59e0b';
  return '#ef4444';
}

export default function ServicesSection({ darkMode }: ServicesSectionProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingType, setBookingType] = useState('inspection');
  const [booked, setBooked] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDay && selectedTime) setBooked(true);
  };

  return (
    <section id="services" className={`py-24 relative overflow-hidden ${darkMode ? '' : 'bg-slate-50/50'}`} ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <Wrench size={13} className="text-green-400" />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">Services & Inspection</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Expert Care for <span className="gradient-text">Your Vehicle</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Professional mechanics, genuine parts, and transparent pricing at our Kampala workshop.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Mechanical Health Visualizer */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                <Activity size={18} className="text-green-500" />
              </div>
              <div>
                <h3 className="font-bold" style={{ color: darkMode ? 'white' : '#0f172a' }}>3D Mechanical Overview</h3>
                <p className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Real-time vehicle health monitoring</p>
              </div>
            </div>

            {/* Car silhouette + health overlay */}
            <div className={`relative rounded-2xl overflow-hidden mb-6 ${darkMode ? 'bg-slate-800/50' : 'bg-slate-50'}`}>
              <img
                src="https://images.pexels.com/photos/8478223/pexels-photo-8478223.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=800"
                alt="Mechanic"
                className="w-full h-48 object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-3">
                  {mechanicalParts.slice(0, 3).map(part => (
                    <div key={part.name} className="glass rounded-xl p-2 text-center">
                      <div className="text-lg">{part.icon}</div>
                      <div className="text-xs font-bold text-white">{part.name}</div>
                      <div className="text-xs font-bold" style={{ color: getHealthColor(part.health) }}>{part.health}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {mechanicalParts.map((part, i) => (
                <motion.div
                  key={part.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-lg w-7 text-center">{part.icon}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-semibold" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>{part.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold" style={{ color: getHealthColor(part.health) }}>{part.status}</span>
                        <span className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{part.health}%</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: 'rgba(34,197,94,0.1)' }}>
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${part.health}%` } : {}}
                        transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: 'easeOut' }}
                        style={{ background: `linear-gradient(90deg, ${getHealthColor(part.health)}, ${getHealthColor(part.health)}99)` }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Service Booking Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                <Calendar size={18} className="text-green-500" />
              </div>
              <div>
                <h3 className="font-bold" style={{ color: darkMode ? 'white' : '#0f172a' }}>Book a Service</h3>
                <p className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Schedule at our Kampala workshop</p>
              </div>
            </div>

            {booked ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                <h4 className="font-bold mb-1" style={{ color: darkMode ? 'white' : '#0f172a' }}>Booking Confirmed!</h4>
                <p className="text-sm mb-2" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                  {bookingType} — {selectedDay}, {selectedTime}
                </p>
                <p className="text-xs text-green-500">Our team will confirm via WhatsApp shortly.</p>
                <button onClick={() => { setBooked(false); setSelectedDay(null); setSelectedTime(null); }}
                  className="btn-secondary mt-5 text-sm">Book Another</button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-4">
                {/* Service type */}
                <div>
                  <label className="block text-xs font-semibold mb-2" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Service Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['inspection', 'test drive', 'maintenance', 'repair'].map(type => (
                      <button key={type} type="button"
                        onClick={() => setBookingType(type)}
                        className={`py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
                          bookingType === type ? 'bg-green-500 text-white' : darkMode ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Day picker */}
                <div>
                  <label className="block text-xs font-semibold mb-2" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Select Day (This Week)</label>
                  <div className="grid grid-cols-6 gap-1.5">
                    {days.map((d, i) => (
                      <button key={d} type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`py-2.5 rounded-xl text-xs font-bold flex flex-col items-center gap-0.5 transition-all ${
                          selectedDay === d ? 'bg-green-500 text-white shadow-sm' : darkMode ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {d}
                        <span className={`text-[9px] ${selectedDay === d ? 'text-green-100' : ''}`}>{12 + i}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time picker */}
                <div>
                  <label className="block text-xs font-semibold mb-2" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Select Time</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {timeSlots.map(t => (
                      <button key={t} type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                          selectedTime === t ? 'bg-green-500 text-white' : darkMode ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <input type="text" placeholder="Your name & phone number" required
                  className={`input-field ${darkMode ? '' : 'bg-slate-50 border-slate-200 text-slate-800'}`} />

                <button type="submit"
                  disabled={!selectedDay || !selectedTime}
                  className={`w-full btn-primary justify-center text-sm py-3.5 ${(!selectedDay || !selectedTime) ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Calendar size={15} />
                  Confirm Booking
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Service Packages */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold text-center mb-8" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Service Packages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {servicePackages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className={`relative p-6 rounded-2xl cursor-pointer transition-all ${
                  activeService === i
                    ? 'border-2 border-green-500 shadow-lg shadow-green-500/20'
                    : darkMode ? 'border border-slate-800 glass' : 'border border-slate-200 bg-white shadow-sm'
                } ${pkg.popular ? 'ring-2 ring-green-500/50' : ''}`}
                onClick={() => setActiveService(i)}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wide">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-3xl mb-3">{pkg.icon}</div>
                <h4 className="font-bold mb-1" style={{ color: darkMode ? 'white' : '#0f172a' }}>{pkg.name}</h4>
                <p className="text-2xl font-black text-green-500 mb-0.5">{pkg.price}</p>
                <p className="text-xs mb-4" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>~{pkg.duration}</p>
                <ul className="space-y-2">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>
                      <span className="text-green-500">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full mt-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeService === i ? 'bg-green-500 text-white' : darkMode ? 'bg-slate-800 text-green-400 hover:bg-green-500/10' : 'bg-green-50 text-green-700 hover:bg-green-100'
                }`}>
                  Book This Package
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
