import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calculator, TrendingUp, Building, Upload, CheckCircle, AlertCircle } from 'lucide-react';

interface FinancingSectionProps {
  darkMode: boolean;
}

const formatUGX = (n: number) => new Intl.NumberFormat('en-UG', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

export default function FinancingSection({ darkMode }: FinancingSectionProps) {
  const [carPrice, setCarPrice] = useState(185000000);
  const [downPayment, setDownPayment] = useState(50000000);
  const [loanTerm, setLoanTerm] = useState(36);
  const [interestRate, setInterestRate] = useState(18);
  const [monthly, setMonthly] = useState(0);
  const [total, setTotal] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [activeFinTab, setActiveFinTab] = useState<'calculator' | 'tradein' | 'apply'>('calculator');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [tradeSubmitted, setTradeSubmitted] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  // Loan amount
  const loanAmount = Math.max(0, carPrice - downPayment);
  const downPct = Math.round((downPayment / carPrice) * 100);

  useEffect(() => {
    const r = interestRate / 100 / 12;
    const n = loanTerm;
    if (r === 0) {
      setMonthly(loanAmount / n);
      setTotal(loanAmount);
      setTotalInterest(0);
    } else {
      const m = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthly(m);
      setTotal(m * n);
      setTotalInterest(m * n - loanAmount);
    }
  }, [carPrice, downPayment, loanTerm, interestRate, loanAmount]);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleTrade = (e: React.FormEvent) => {
    e.preventDefault();
    setTradeSubmitted(true);
  };

  const pi = Math.round((loanAmount / total) * 100) || 0;
  const ii = 100 - pi;

  const inputCls = `input-field ${darkMode ? '' : 'bg-slate-50 border-slate-200 text-slate-800'}`;

  return (
    <section id="financing" className={`py-24 relative overflow-hidden ${darkMode ? '' : 'bg-slate-50/80'}`} ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
            <Calculator size={13} className="text-green-400" />
            <span className="text-xs font-bold text-green-400 tracking-widest uppercase">Financing Center</span>
          </div>
          <h2 className="section-title mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>
            Drive Now, <span className="gradient-text">Pay Smart</span>
          </h2>
          <p className="section-subtitle mx-auto" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
            Flexible financing through Uganda's top banking partners. Calculate your monthly installments in real-time.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className={`inline-flex gap-1 p-1 rounded-2xl ${darkMode ? 'bg-slate-800/80 border border-slate-700' : 'bg-white border border-slate-200 shadow-sm'}`}>
            {[
              { key: 'calculator', label: '🔢 Calculator', icon: Calculator },
              { key: 'tradein', label: '🔄 Trade-In', icon: TrendingUp },
              { key: 'apply', label: '📋 Apply Now', icon: Building },
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setActiveFinTab(t.key as any)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeFinTab === t.key
                    ? 'bg-green-500 text-white shadow-sm shadow-green-500/30'
                    : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Tab */}
        {activeFinTab === 'calculator' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Controls */}
            <div className={`p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ color: darkMode ? 'white' : '#0f172a' }}>
                <Calculator size={18} className="text-green-500" />
                Finance Calculator
              </h3>

              <div className="space-y-6">
                {/* Car Price */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Car Price (UGX)</label>
                    <span className="text-sm font-bold text-green-500">{formatUGX(carPrice)}</span>
                  </div>
                  <input type="range" min={30000000} max={500000000} step={5000000} value={carPrice}
                    onChange={e => setCarPrice(Number(e.target.value))}
                    style={{ background: `linear-gradient(to right, #22c55e ${((carPrice - 30000000) / (500000000 - 30000000)) * 100}%, rgba(34,197,94,0.15) 0%)` }}
                  />
                  <div className="flex justify-between text-xs mt-1" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>
                    <span>UGX 30M</span><span>UGX 500M</span>
                  </div>
                </div>

                {/* Down Payment */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Down Payment ({downPct}%)</label>
                    <span className="text-sm font-bold text-green-500">{formatUGX(downPayment)}</span>
                  </div>
                  <input type="range" min={0} max={carPrice} step={5000000} value={downPayment}
                    onChange={e => setDownPayment(Number(e.target.value))}
                    style={{ background: `linear-gradient(to right, #22c55e ${downPct}%, rgba(34,197,94,0.15) 0%)` }}
                  />
                  <div className="flex justify-between text-xs mt-1" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>
                    <span>UGX 0</span><span>{formatUGX(carPrice)}</span>
                  </div>
                </div>

                {/* Loan Term */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Loan Term</label>
                    <span className="text-sm font-bold text-green-500">{loanTerm} months</span>
                  </div>
                  <div className="flex gap-2">
                    {[12, 24, 36, 48, 60].map(t => (
                      <button key={t} onClick={() => setLoanTerm(t)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                          loanTerm === t ? 'bg-green-500 text-white shadow-sm' : darkMode ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >{t}m</button>
                    ))}
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Annual Interest Rate</label>
                    <span className="text-sm font-bold text-green-500">{interestRate}%</span>
                  </div>
                  <input type="range" min={5} max={30} step={0.5} value={interestRate}
                    onChange={e => setInterestRate(Number(e.target.value))}
                    style={{ background: `linear-gradient(to right, #22c55e ${((interestRate - 5) / 25) * 100}%, rgba(34,197,94,0.15) 0%)` }}
                  />
                  <div className="flex justify-between text-xs mt-1" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>
                    <span>5%</span><span>30%</span>
                  </div>
                </div>
              </div>

              {/* Partners */}
              <div className="mt-6 pt-6 border-t border-slate-700/30">
                <p className="text-xs mb-2" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Banking Partners</p>
                <div className="flex flex-wrap gap-2">
                  {['Stanbic Bank', 'DFCU Bank', 'Equity Bank', 'Centenary Bank', 'Housing Finance'].map(b => (
                    <span key={b} className={`text-xs px-2.5 py-1 rounded-lg font-medium ${darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>{b}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Visual output */}
            <div className="space-y-4">
              {/* Monthly Payment card */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-green-600 to-green-800 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative z-10">
                  <p className="text-green-100 text-sm font-medium mb-1">Monthly Payment</p>
                  <p className="text-4xl font-black mb-1 tracking-tight">
                    UGX {formatUGX(Math.round(monthly))}
                  </p>
                  <p className="text-green-200 text-sm">
                    per month for {loanTerm} months
                  </p>
                </div>
              </div>

              {/* Breakdown cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Loan Amount', value: formatUGX(loanAmount), color: 'text-white' },
                  { label: 'Total Interest', value: formatUGX(Math.round(totalInterest)), color: 'text-yellow-400' },
                  { label: 'Total Cost', value: formatUGX(Math.round(total + downPayment)), color: 'text-green-400' },
                ].map(s => (
                  <div key={s.label} className={`p-4 rounded-xl text-center ${darkMode ? 'bg-slate-900/80 border border-slate-800' : 'bg-white border border-slate-200 shadow-sm'}`}>
                    <p className="text-xs mb-1" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>{s.label}</p>
                    <p className={`text-sm font-bold ${s.color}`}>UGX {s.value}</p>
                  </div>
                ))}
              </div>

              {/* Visual pie-like bars */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'glass border border-green-500/10' : 'bg-white border border-slate-200 shadow-sm'}`}>
                <h4 className="text-sm font-bold mb-4" style={{ color: darkMode ? 'white' : '#0f172a' }}>Payment Breakdown</h4>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Principal</span>
                      <span className="text-green-400 font-bold">{pi}%</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(34,197,94,0.15)' }}>
                      <div className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400 transition-all duration-700"
                        style={{ width: `${pi}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Interest</span>
                      <span className="text-yellow-400 font-bold">{ii}%</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(245,158,11,0.15)' }}>
                      <div className="h-full rounded-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-700"
                        style={{ width: `${ii}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Down Payment</span>
                      <span className="text-blue-400 font-bold">{downPct}%</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(59,130,246,0.15)' }}>
                      <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-700"
                        style={{ width: `${downPct}%` }} />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-700/30">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={13} className="text-green-400 flex-shrink-0" />
                    <p className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>
                      Rates are estimates. Contact us or apply online for final approval and best rates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Trade-In Tab */}
        {activeFinTab === 'tradein' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className={`max-w-2xl mx-auto p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                <TrendingUp size={18} className="text-green-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color: darkMode ? 'white' : '#0f172a' }}>Trade-In Valuation</h3>
                <p className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Get an instant estimate for your current vehicle</p>
              </div>
            </div>

            {tradeSubmitted ? (
              <div className="text-center py-10">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h4 className="text-lg font-bold mb-2" style={{ color: darkMode ? 'white' : '#0f172a' }}>Valuation Request Received!</h4>
                <p style={{ color: darkMode ? '#94a3b8' : '#64748b' }} className="text-sm">Our team will contact you within 2 hours with your vehicle's trade-in value.</p>
                <button onClick={() => setTradeSubmitted(false)} className="btn-secondary mt-6 text-sm">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={handleTrade} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Vehicle Make</label>
                    <input required type="text" placeholder="e.g. Toyota" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Model</label>
                    <input required type="text" placeholder="e.g. RAV4" className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Year</label>
                    <input required type="number" placeholder="e.g. 2019" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Mileage (km)</label>
                    <input required type="number" placeholder="e.g. 45000" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Condition</label>
                  <select required className={inputCls} style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : '#f8fafc', color: darkMode ? 'white' : '#0f172a' }}>
                    <option value="">Select condition</option>
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                    <option>Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Your Name & Phone</label>
                  <input required type="text" placeholder="Full name and phone number" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-2" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Upload Vehicle Photos</label>
                  <div className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${darkMode ? 'border-green-500/30 hover:border-green-500/60 bg-green-500/5' : 'border-green-300 hover:border-green-500 bg-green-50'}`}>
                    <Upload size={24} className="text-green-500 mx-auto mb-2" />
                    <p className="text-xs font-medium" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>Drag & drop or click to upload photos</p>
                    <p className="text-xs mt-1" style={{ color: darkMode ? '#475569' : '#94a3b8' }}>PNG, JPG up to 10MB each</p>
                  </div>
                </div>
                <button type="submit" className="w-full btn-primary justify-center text-sm py-3.5">
                  Get Instant Valuation
                </button>
              </form>
            )}
          </motion.div>
        )}

        {/* Apply Tab */}
        {activeFinTab === 'apply' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className={`max-w-2xl mx-auto p-8 rounded-2xl ${darkMode ? 'glass border border-green-500/15' : 'bg-white border border-slate-200 shadow-md'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center">
                <Building size={18} className="text-green-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color: darkMode ? 'white' : '#0f172a' }}>Finance Application</h3>
                <p className="text-xs" style={{ color: darkMode ? '#64748b' : '#94a3b8' }}>Secure digital submission to our banking partners</p>
              </div>
            </div>

            {formSubmitted ? (
              <div className="text-center py-10">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                <h4 className="text-lg font-bold mb-2" style={{ color: darkMode ? 'white' : '#0f172a' }}>Application Submitted!</h4>
                <p style={{ color: darkMode ? '#94a3b8' : '#64748b' }} className="text-sm mb-4">Thank you! Our finance team will review your application and call within 24 hours.</p>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl ${darkMode ? 'bg-green-500/10 border border-green-500/20' : 'bg-green-50 border border-green-200'}`}>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-500 font-semibold">Ref: ABK-{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
                </div>
                <button onClick={() => setFormSubmitted(false)} className="btn-secondary mt-6 text-sm block mx-auto">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>First Name</label>
                    <input required type="text" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Last Name</label>
                    <input required type="text" className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Phone</label>
                    <input required type="tel" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Email</label>
                    <input required type="email" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Monthly Income (UGX)</label>
                  <input required type="number" placeholder="e.g. 5000000" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Employment Status</label>
                  <select required className={inputCls} style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : '#f8fafc', color: darkMode ? 'white' : '#0f172a' }}>
                    <option value="">Select status</option>
                    <option>Employed</option>
                    <option>Self-Employed</option>
                    <option>Business Owner</option>
                    <option>Government Employee</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Preferred Bank</label>
                  <select required className={inputCls} style={{ background: darkMode ? 'rgba(15,23,42,0.8)' : '#f8fafc', color: darkMode ? 'white' : '#0f172a' }}>
                    <option value="">Select bank</option>
                    <option>Stanbic Bank Uganda</option>
                    <option>DFCU Bank</option>
                    <option>Equity Bank Uganda</option>
                    <option>Centenary Bank</option>
                    <option>Housing Finance Bank</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: darkMode ? '#94a3b8' : '#475569' }}>Vehicle Interested In</label>
                  <input type="text" placeholder="e.g. 2022 Toyota Land Cruiser Prado" className={inputCls} />
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" required id="terms" className="mt-1 w-4 h-4 accent-green-500" />
                  <label htmlFor="terms" className="text-xs" style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
                    I agree to the <span className="text-green-500 cursor-pointer">Terms & Conditions</span> and consent to a credit check by AutoBond Kampala and its banking partners.
                  </label>
                </div>
                <button type="submit" className="w-full btn-primary justify-center text-sm py-3.5">
                  Submit Finance Application 🔒
                </button>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
