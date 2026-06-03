import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Search, Heart, Eye, Fuel, Gauge, Calendar, ChevronLeft, ChevronRight, X, Star } from 'lucide-react';
import { inventory, Car } from '../data/inventory';

interface InventorySectionProps {
  darkMode: boolean;
  scrollToSection: (id: string) => void;
}

const formatPrice = (p: number) => new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(p);

export default function InventorySection({ darkMode, scrollToSection }: InventorySectionProps) {
  const [search, setSearch] = useState('');
  const [filterMake, setFilterMake] = useState('All');
  const [filterFuel, setFilterFuel] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [likedCars, setLikedCars] = useState<Set<string>>(new Set());
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const makes = ['All', ...new Set(inventory.map(c => c.make))];
  const fuels = ['All', ...new Set(inventory.map(c => c.fuel))];

  const filtered = inventory
    .filter(c =>
      (filterMake === 'All' || c.make === filterMake) &&
      (filterFuel === 'All' || c.fuel === filterFuel) &&
      (search === '' || `${c.make} ${c.model} ${c.year}`.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
      return 0;
    });

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedCars(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const openCar = (car: Car) => {
    setSelectedCar(car);
    setSelectedImageIndex(0);
    setActiveTab('overview');
  };

  const badgeColor = (badge?: string) => {
    if (badge === 'Hot') return 'badge-hot';
    if (badge === 'New') return 'badge-new';
    if (badge === 'Featured') return 'badge badge-new';
    return '';
  };

  return (
    <section id="inventory" className={`py-24 relative ${darkMode ? '' : 'bg-slate-50/50'}`} ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">3D Inventory</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            The Car <span className="gradient-text">Bond</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Browse our curated selection of premium vehicles. Every car is thoroughly inspected, verified, and ready for you.
          </p>
        </motion.div>

        {/* Search + Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`rounded-2xl p-4 mb-6 ${darkMode ? 'glass' : 'bg-white shadow-sm border border-slate-200'}`}
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500" />
              <input
                type="text"
                placeholder="Search make, model, year..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9"
                style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(248,250,252,0.9)', color: darkMode ? 'white' : '#0f172a' }}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <select value={filterMake} onChange={e => setFilterMake(e.target.value)} className="input-field w-auto text-sm" style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(248,250,252,0.9)', color: darkMode ? 'white' : '#0f172a' }}>
                {makes.map(m => <option key={m} value={m}>{m === 'All' ? 'All Makes' : m}</option>)}
              </select>
              <select value={filterFuel} onChange={e => setFilterFuel(e.target.value)} className="input-field w-auto text-sm" style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(248,250,252,0.9)', color: darkMode ? 'white' : '#0f172a' }}>
                {fuels.map(f => <option key={f} value={f}>{f === 'All' ? 'All Fuels' : f}</option>)}
              </select>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="input-field w-auto text-sm" style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(248,250,252,0.9)', color: darkMode ? 'white' : '#0f172a' }}>
                <option value="default">Sort By</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="year-desc">Newest First</option>
                <option value="mileage-asc">Lowest Mileage</option>
              </select>
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className={`px-3 py-2 rounded-xl text-sm font-medium border transition-all ${darkMode ? 'border-green-500/30 text-green-400 hover:bg-green-500/10' : 'border-green-300 text-green-700 hover:bg-green-50'}`}
              >
                {viewMode === 'grid' ? '≡ List' : '⊞ Grid'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
            Showing <span className="text-green-400 font-semibold">{filtered.length}</span> vehicles
          </p>
          <p className="text-sm text-green-400 font-semibold">💡 Click any car for full details</p>
        </div>

        {/* Car Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filtered.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`car-card rounded-2xl overflow-hidden cursor-pointer ${
                darkMode ? 'bg-slate-900/80 border border-slate-800 hover:border-green-500/40' : 'bg-white border border-slate-100 shadow-md hover:shadow-green-100'
              } ${viewMode === 'list' ? 'flex' : ''}`}
              onClick={() => openCar(car)}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-64 flex-shrink-0' : 'aspect-video'}`}>
                <img
                  src={car.image}
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                />
                <div className="img-overlay absolute inset-0" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {car.badge && (
                    <span className={`badge ${badgeColor(car.badge)}`}>{car.badge}</span>
                  )}
                  <span className={`badge ${car.condition === 'New' ? 'badge-new' : 'badge-sold'}`}>{car.condition}</span>
                </div>

                {/* Like button */}
                <button
                  onClick={e => toggleLike(car.id, e)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 transition-colors"
                >
                  <Heart size={14} fill={likedCars.has(car.id) ? '#ef4444' : 'none'} className={likedCars.has(car.id) ? 'text-red-500' : 'text-white'} />
                </button>

                {/* Color dots */}
                <div className="absolute bottom-3 left-3 flex gap-1">
                  {car.colors.map((c, ci) => (
                    <div key={ci} className="w-3.5 h-3.5 rounded-full border-2 border-white/60 shadow" style={{ background: c.hex }} title={c.name} />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold leading-tight" style={{ color: darkMode ? 'white' : '#0f172a' }}>
                      {car.make} {car.model}
                    </h3>
                    <p className="text-xs text-green-500 font-semibold">{car.category} · {car.transmission}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={12} fill="#f59e0b" className="text-yellow-400" />
                    <span className="text-xs font-semibold" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>4.9</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
                    <Calendar size={12} className="text-green-500" />
                    {car.year}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
                    <Gauge size={12} className="text-green-500" />
                    {car.mileage.toLocaleString()} km
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
                    <Fuel size={12} className="text-green-500" />
                    {car.fuel}
                  </div>
                </div>

                {/* Engine specs quick bar */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: 'HP', value: car.horsepower },
                    { label: 'Nm', value: car.torque },
                    { label: '0-100', value: car.acceleration },
                  ].map(s => (
                    <div key={s.label} className={`text-center py-2 rounded-xl ${darkMode ? 'bg-slate-800/60' : 'bg-slate-50'}`}>
                      <div className="text-sm font-bold text-green-500">{s.value}</div>
                      <div className="text-[10px]" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Starting from</p>
                    <p className="text-lg font-bold text-green-500">{formatPrice(car.price)}</p>
                  </div>
                  <button
                    onClick={() => openCar(car)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20 transition-colors"
                  >
                    <Eye size={13} />
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: darkMode ? 'white' : '#0f172a' }}>No vehicles found</h3>
            <p style={{ color: '#94a3b8' }}>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Car Detail Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center modal-overlay p-4"
            onClick={() => setSelectedCar(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl ${darkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white border border-slate-200'}`}
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                {/* Image Carousel */}
                <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                  <img
                    src={selectedCar.images[selectedImageIndex] || selectedCar.image}
                    alt={selectedCar.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="img-overlay absolute inset-0" />

                  {/* Nav arrows */}
                  {selectedCar.images.length > 1 && (
                    <>
                      <button onClick={() => setSelectedImageIndex(p => Math.max(0, p - 1))}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors text-white">
                        <ChevronLeft size={20} />
                      </button>
                      <button onClick={() => setSelectedImageIndex(p => Math.min(selectedCar.images.length - 1, p + 1))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors text-white">
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  {/* Close */}
                  <button
                    onClick={() => setSelectedCar(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors text-white"
                  >
                    <X size={18} />
                  </button>

                  {/* Price badge */}
                  <div className="absolute bottom-4 left-4">
                    <div className="glass px-4 py-2 rounded-xl">
                      <p className="text-xs text-green-400 font-semibold">Price</p>
                      <p className="text-xl font-bold text-white">{formatPrice(selectedCar.price)}</p>
                    </div>
                  </div>

                  {/* Image indicators */}
                  <div className="absolute bottom-4 right-4 flex gap-1">
                    {selectedCar.images.map((_, i) => (
                      <button key={i} onClick={() => setSelectedImageIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === selectedImageIndex ? 'bg-green-500 w-4' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Title row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1" style={{ color: darkMode ? 'white' : '#0f172a' }}>
                      {selectedCar.year} {selectedCar.make} {selectedCar.model}
                    </h2>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${selectedCar.condition === 'New' ? 'badge-new' : 'badge-sold'}`}>{selectedCar.condition}</span>
                      {selectedCar.badge && <span className={`badge ${badgeColor(selectedCar.badge)}`}>{selectedCar.badge}</span>}
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="#f59e0b" className="text-yellow-400" />)}
                        <span className="text-xs text-slate-400 ml-1">(4.9/5)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-secondary text-sm py-2 px-4">
                      💬 WhatsApp
                    </button>
                    <button className="btn-primary text-sm py-2 px-4" onClick={() => scrollToSection('financing')}>
                      Calculate Finance
                    </button>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {[
                    { label: 'Mileage', value: `${selectedCar.mileage.toLocaleString()} km` },
                    { label: 'Engine', value: selectedCar.engine },
                    { label: 'Transmission', value: selectedCar.transmission },
                    { label: '0-100 km/h', value: selectedCar.acceleration },
                  ].map(s => (
                    <div key={s.label} className={`p-3 rounded-xl text-center ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                      <p className="text-xs mb-1" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{s.label}</p>
                      <p className="text-sm font-bold text-green-500">{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Tabs */}
                <div className={`flex gap-1 p-1 rounded-xl mb-6 ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                  {['overview', 'specs', 'features', 'colors'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                        activeTab === tab
                          ? 'bg-green-500 text-white shadow-sm'
                          : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="leading-relaxed mb-6" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>{selectedCar.description}</p>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: 'Horsepower', value: `${selectedCar.horsepower} HP`, pct: (selectedCar.horsepower / 500) * 100 },
                        { label: 'Torque', value: `${selectedCar.torque} Nm`, pct: (selectedCar.torque / 800) * 100 },
                        { label: 'Top Speed', value: `${selectedCar.topSpeed} km/h`, pct: (selectedCar.topSpeed / 300) * 100 },
                      ].map(s => (
                        <div key={s.label} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                          <p className="text-xs mb-1" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{s.label}</p>
                          <p className="text-lg font-bold text-green-500 mb-2">{s.value}</p>
                          <div className="h-1.5 rounded-full bg-slate-700">
                            <div className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400" style={{ width: `${s.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'specs' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(selectedCar.specs).map(([key, val]) => (
                        <div key={key} className={`flex justify-between items-center p-3 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                          <span className="text-sm capitalize" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <span className="text-sm font-semibold text-green-500">{val}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'features' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedCar.features.map((f, i) => (
                        <div key={i} className={`flex items-center gap-2.5 p-3 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                          <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-green-500 text-xs">✓</span>
                          </div>
                          <span className="text-sm" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'colors' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="text-sm mb-4" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Available color options for this vehicle:</p>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedCar.colors.map((c, i) => (
                        <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-slate-50'}`}>
                          <div className="w-10 h-10 rounded-xl border-2 border-white/20 shadow-md" style={{ background: c.hex }} />
                          <span className="text-sm font-medium" style={{ color: darkMode ? 'white' : '#0f172a' }}>{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
