import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Car, ChevronDown } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const navLinks = [
  { id: 'home', label: 'Home' },
  {
    id: 'inventory', label: 'Inventory', sub: [
      { id: 'inventory', label: '3D Inventory' },
      { id: 'showroom', label: '360° Showroom' },
    ]
  },
  { id: 'financing', label: 'Finance' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
];

export default function Navbar({ darkMode, toggleDarkMode, activeSection, scrollToSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar text-white text-xs font-semibold text-center py-2 tracking-wide">
        🚗 Uganda's Premier Car Bond — Open Mon-Sat 8AM-7PM | Kampala, Uganda | +256 700 123 456
      </div>

      <nav
        className={`sticky-nav ${scrolled ? 'scrolled' : ''} ${darkMode ? '' : 'light-mode'}`}
        style={{ top: 0 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => handleNav('home')} className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform">
                <Car size={18} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-900 tracking-tight" style={{ fontWeight: 900, letterSpacing: '-0.03em', color: darkMode ? 'white' : '#0f172a' }}>
                  Auto<span className="text-green-500">Bond</span>
                </span>
                <span className="text-[10px] text-green-500 font-semibold tracking-widest uppercase">Kampala</span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.id} className="relative"
                  onMouseEnter={() => link.sub && setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={() => !link.sub && handleNav(link.id)}
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeSection === link.id
                        ? 'text-green-500 bg-green-500/10'
                        : darkMode ? 'text-slate-300 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                    {link.sub && <ChevronDown size={14} className={`transition-transform ${openDropdown === link.id ? 'rotate-180' : ''}`} />}
                  </button>

                  {/* Dropdown */}
                  {link.sub && (
                    <AnimatePresence>
                      {openDropdown === link.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className={`absolute top-full left-0 mt-1 w-44 rounded-xl shadow-xl z-50 overflow-hidden ${darkMode ? 'glass' : 'bg-white border border-slate-200'}`}
                        >
                          {link.sub.map(sub => (
                            <button key={sub.id} onClick={() => handleNav(sub.id)}
                              className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                                darkMode ? 'text-slate-300 hover:text-green-400 hover:bg-green-500/10' : 'text-slate-600 hover:text-green-600 hover:bg-green-50'
                              }`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleDarkMode}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                  darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <button
                onClick={() => handleNav('inventory')}
                className="hidden sm:flex btn-primary text-sm py-2 px-5"
              >
                View Cars
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                  darkMode ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t ${darkMode ? 'border-slate-800 bg-slate-900/98' : 'border-slate-200 bg-white/98'}`}
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map(link => (
                  <div key={link.id}>
                    <button
                      onClick={() => !link.sub ? handleNav(link.id) : setOpenDropdown(openDropdown === link.id ? null : link.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-sm font-medium transition-colors ${
                        activeSection === link.id
                          ? 'text-green-500 bg-green-500/10'
                          : darkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      {link.label}
                      {link.sub && <ChevronDown size={14} className={openDropdown === link.id ? 'rotate-180' : ''} />}
                    </button>
                    {link.sub && openDropdown === link.id && (
                      <div className="ml-4 space-y-1">
                        {link.sub.map(sub => (
                          <button key={sub.id} onClick={() => handleNav(sub.id)}
                            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm ${darkMode ? 'text-slate-400 hover:text-green-400' : 'text-slate-500 hover:text-green-600'}`}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-2">
                  <button onClick={() => handleNav('financing')} className="w-full btn-primary justify-center">
                    Calculate Finance
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
