import { Car } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  scrollToSection?: (id: string) => void;
}

export default function Footer({ darkMode }: FooterProps) {
  const links = {
    'Inventory': ['All Vehicles', 'SUVs', 'Sedans', 'Sports Cars', 'New Arrivals'],
    'Services': ['Vehicle Inspection', 'Service Booking', 'Trade-In', 'Finance Calculator'],
    'Company': ['About Us', 'Our Team', 'Careers', 'Contact Us'],
    'Legal': ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  };

  return (
    <footer className={`relative pt-16 pb-8 border-t ${darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'}`}>
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-lg shadow-green-500/30">
                <Car size={18} className="text-white" />
              </div>
              <div>
                <div className="text-base font-900" style={{ fontWeight: 900, color: darkMode ? 'white' : '#0f172a' }}>
                  Auto<span className="text-green-500">Bond</span>
                </div>
                <div className="text-[10px] text-green-500 font-semibold tracking-widest uppercase">Kampala</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
              Uganda's premier car bond. We offer the finest selection of quality vehicles with transparent pricing and exceptional service.
            </p>
            <div className="flex gap-3">
            {[
              { icon: '📘', label: 'Facebook' },
              { icon: '📸', label: 'Instagram' },
              { icon: '🐦', label: 'Twitter' },
              { icon: '▶️', label: 'YouTube' },
            ].map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors text-sm ${
                    darkMode ? 'bg-slate-800 hover:bg-green-500/20' : 'bg-white hover:bg-green-50 border border-slate-200'
                  }`}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-green-500">{category}</h4>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <button
                      className={`text-sm transition-colors text-left ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>
            © 2025 AutoBond Kampala. All rights reserved. Plot 45, Kampala Road, Uganda.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>
              Trusted by <span className="text-green-500 font-bold">2,400+</span> Ugandans
            </p>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-xs">★</span>)}
              <span className="text-xs ml-1" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>4.9/5</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
