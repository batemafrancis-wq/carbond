import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, MessageCircle, CheckCircle, Send } from 'lucide-react';

interface AboutSectionProps {
  darkMode: boolean;
}

const team = [
  {
    name: 'David Mukasa',
    role: 'General Manager',
    specialty: 'Fleet & Premium Sales',
    avatar: '👨🏾‍💼',
    phone: '+256 700 123 456',
  },
  {
    name: 'Sarah Nakato',
    role: 'Senior Sales Manager',
    specialty: 'SUVs & Luxury Vehicles',
    avatar: '👩🏾‍💼',
    phone: '+256 700 234 567',
  },
  {
    name: 'James Okello',
    role: 'Finance Specialist',
    specialty: 'Banking & Leasing',
    avatar: '👨🏾‍💻',
    phone: '+256 700 345 678',
  },
  {
    name: 'Grace Namuli',
    role: 'Lead Mechanic',
    specialty: 'Engine & Diagnostics',
    avatar: '👩🏾‍🔧',
    phone: '+256 700 456 789',
  },
  {
    name: 'Emmanuel Ssali',
    role: 'Detailing Expert',
    specialty: 'Paint & Interior',
    avatar: '👨🏾‍🔧',
    phone: '+256 700 567 890',
  },
  {
    name: 'Ruth Apio',
    role: 'Customer Relations',
    specialty: 'Inquiries & Scheduling',
    avatar: '👩🏾‍💼',
    phone: '+256 700 678 901',
  },
];

export default function AboutSection({ darkMode }: AboutSectionProps) {
  const [contactSent, setContactSent] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
  };

  const inputCls = `input-field ${darkMode ? '' : 'bg-slate-50 border-slate-200 text-slate-800'}`;

  return (
    <section id="about" className={`py-24 relative overflow-hidden ${darkMode ? '' : 'bg-white'}`} ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <MapPin size={13} className="text-green-400" />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">About Us & Contact</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Visit Us in <span className="gradient-text">Kampala</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Located in the heart of Kampala, AutoBond is Uganda's most trusted car bond. Come see us in person or connect online.
          </p>
        </motion.div>

        {/* Map + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* 3D Map Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`rounded-2xl overflow-hidden ${darkMode ? 'border border-green-500/15' : 'border border-slate-200 shadow-lg'}`}
          >
            {/* Interactive Map (iframe placeholder with styled fallback) */}
            <div className="relative aspect-video map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63834.59878978437!2d32.5493!3d0.3476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc0f903b5c0b%3A0x1a7cff2fd02d5e46!2sKampala%2C%20Uganda!5e0!3m2!1sen!2sug!4v1699999999999!5m2!1sen!2sug"
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', top: 0, left: 0, filter: darkMode ? 'invert(90%) hue-rotate(180deg)' : 'none' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AutoBond Kampala Location"
              />

              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 glass rounded-xl p-3 z-10">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-white">AutoBond Kampala</span>
                </div>
                <p className="text-xs text-white/60">Plot 45, Kampala Road, Kampala</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Quick contact cards */}
            {[
              { icon: <MapPin size={20} className="text-green-500" />, title: 'Our Location', lines: ['Plot 45, Kampala Road', 'Kampala, Uganda', 'Near Kampala City Centre'] },
              { icon: <Phone size={20} className="text-green-500" />, title: 'Phone & WhatsApp', lines: ['+256 700 123 456', '+256 700 234 567', 'Mon-Sat: 8AM – 7PM'] },
              { icon: <Mail size={20} className="text-green-500" />, title: 'Email', lines: ['info@autobondkampala.ug', 'sales@autobondkampala.ug'] },
            ].map((info, i) => (
              <div key={i} className={`flex gap-4 p-5 rounded-2xl ${darkMode ? 'glass border border-green-500/10' : 'bg-slate-50 border border-slate-200'}`}>
                <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1" style={{ color: darkMode ? 'white' : '#0f172a' }}>{info.title}</h4>
                  {info.lines.map((l, li) => (
                    <p key={li} className="text-xs" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>{l}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/256700123456"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-[#25d366] text-white font-bold text-sm hover:bg-[#1fb855] transition-colors shadow-lg shadow-green-500/20"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Meet Our <span className="gradient-text">Team</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                className={`team-card p-4 text-center`}
              >
                <div className="text-4xl mb-2">{member.avatar}</div>
                <h4 className="font-bold text-xs mb-0.5" style={{ color: darkMode ? 'white' : '#0f172a' }}>{member.name}</h4>
                <p className="text-green-500 text-[10px] font-semibold mb-1">{member.role}</p>
                <p className="text-[10px] leading-tight" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{member.specialty}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className={`max-w-2xl mx-auto p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}
        >
          <h3 className="text-xl font-bold mb-2 text-center" style={{ color: darkMode ? 'white' : '#0f172a' }}>Send Us a Message</h3>
          <p className="text-sm text-center mb-6" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>We reply within 30 minutes during business hours</p>

          {contactSent ? (
            <div className="text-center py-8">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
              <h4 className="font-bold mb-1" style={{ color: darkMode ? 'white' : '#0f172a' }}>Message Received!</h4>
              <p className="text-sm" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>We'll get back to you within 30 minutes. Thank you!</p>
              <button onClick={() => setContactSent(false)} className="btn-secondary mt-5 text-sm">Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleContact} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Name</label>
                  <input required type="text" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Phone</label>
                  <input required type="tel" className={inputCls} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Email</label>
                <input type="email" className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Subject</label>
                <select className={inputCls} style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : '#f8fafc', color: darkMode ? 'white' : '#0f172a' }}>
                  <option>Interested in a vehicle</option>
                  <option>Finance inquiry</option>
                  <option>Service booking</option>
                  <option>Trade-in valuation</option>
                  <option>General inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Message</label>
                <textarea required rows={4} className={inputCls} style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="w-full btn-primary justify-center text-sm py-3.5">
                <Send size={15} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
