import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, HelpCircle, RefreshCw, Sparkles, TrendingDown } from 'lucide-react';

export default function TradingCalculator() {
  const [balance, setBalance] = useState<number>(1000);
  const [riskPercent, setRiskPercent] = useState<number>(1);
  const [stopLoss, setStopLoss] = useState<number>(20);
  const [selectedPair, setSelectedPair] = useState<string>('XAUUSD');
  const [lotSize, setLotSize] = useState<number>(0);
  const [riskAmount, setRiskAmount] = useState<number>(0);

  // Simple Forex Lot Calculator Math
  useEffect(() => {
    // Standard Quote currency = USD pip multipliers
    // For 1 standard lot (100,000 units), 1 pip change is:
    // XAUUSD (Gold, 0.10 point): $10
    // EURUSD (0.0001): $10
    // GBPUSD (0.0001): $10
    // AUDUSD (0.0001): $10
    // USDJPY (0.01): approx $9 (since USD is base, JPY is quote)
    let pipValuePerLot = 10; 
    if (selectedPair === 'USDJPY') {
      pipValuePerLot = 9.1;
    }

    const calculatedRiskAmount = balance * (riskPercent / 100);
    setRiskAmount(calculatedRiskAmount);

    if (stopLoss > 0) {
      const calculatedLotSize = calculatedRiskAmount / (stopLoss * pipValuePerLot);
      // Round to 2 decimal places (standard for MT4/MT5 lot sizes)
      setLotSize(Math.max(0.01, Math.round(calculatedLotSize * 100) / 100));
    } else {
      setLotSize(0);
    }
  }, [balance, riskPercent, stopLoss, selectedPair]);

  const presetRisks = [1, 2, 3, 5];

  return (
    <section id="kalkulator" className="py-24 bg-brand-card/30 relative border-t border-b border-slate-800/50">
      {/* Visual neon circles */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-mono mb-4"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>FITUR UTILITY PROFESIONAL</span>
          </motion.div>
          
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Kalkulator Ukuran Lot &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-500 font-bold glow-green">
              Manajemen Risiko
            </span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans">
            Gunakan kalkulator berstandar profesional ini untuk menghitung secara instan lot size yang aman berdasarkan modal dan tingkat toleransi risiko Anda sebelum melakukan open position.
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-brand-card border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative"
          >
            <div className="space-y-6">
              
              {/* Row 1: Pair and Balance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                    <span>PILIH ASSET PAIR</span>
                    <HelpCircle className="h-3.5 w-3.5 text-slate-500 cursor-help" title="Asset instrumen trading" />
                  </label>
                  <select
                    value={selectedPair}
                    onChange={(e) => setSelectedPair(e.target.value)}
                    className="bg-brand-dark text-white font-semibold text-sm px-4 py-3.5 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
                  >
                    <option value="XAUUSD">XAUUSD (Gold)</option>
                    <option value="EURUSD">EURUSD</option>
                    <option value="GBPUSD">GBPUSD</option>
                    <option value="AUDUSD">AUDUSD</option>
                    <option value="USDJPY">USDJPY</option>
                  </select>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                    SALDO AKUN (USD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-500 font-mono text-sm">$</span>
                    <input
                      type="number"
                      value={balance}
                      onChange={(e) => setBalance(Math.max(1, Number(e.target.value)))}
                      className="w-full bg-brand-dark text-white font-mono font-semibold text-sm pl-8 pr-4 py-3.5 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Risk Percentage Preset Buttons */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>PERSENTASE RISIKO (%)</span>
                  <span className="text-xs text-slate-500 font-mono">Tingkat toleransi risiko</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {presetRisks.map((percent) => (
                    <button
                      key={percent}
                      type="button"
                      onClick={() => setRiskPercent(percent)}
                      className={`py-2.5 rounded-xl text-xs font-mono font-bold transition-all ${
                        riskPercent === percent
                          ? 'bg-emerald-500 text-slate-950 border border-emerald-500 font-bold shadow-lg shadow-emerald-500/20'
                          : 'bg-brand-dark text-slate-400 border border-slate-800/80 hover:bg-slate-800/50'
                      }`}
                    >
                      {percent}%
                    </button>
                  ))}
                </div>
                <div className="relative pt-2">
                  <input
                    type="range"
                    min="0.1"
                    max="10"
                    step="0.1"
                    value={riskPercent}
                    onChange={(e) => setRiskPercent(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-ew-resize bg-slate-800 h-1.5 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                    <span>Low Risk (0.5%)</span>
                    <span className="text-emerald-400 font-bold">{riskPercent}% Risk</span>
                    <span>High Risk (10%)</span>
                  </div>
                </div>
              </div>

              {/* Row 3: Stop Loss Input */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                  JARAK STOP LOSS (PIPS)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-brand-dark text-white font-mono font-semibold text-sm px-4 py-3.5 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                  <span className="absolute right-4 top-3.5 text-slate-500 font-mono text-sm">Pips</span>
                </div>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1.5">
                <TrendingDown className="h-3.5 w-3.5 text-emerald-500" />
                Matematika Lot Presisi Tinggi
              </span>
              <span>HasperFX Terminals</span>
            </div>
          </motion.div>

          {/* Results Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 bg-gradient-to-b from-brand-card to-brand-dark border border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden"
          >
            {/* Visual glow bg */}
            <div className="absolute inset-0 bg-emerald-500/5 mix-blend-color-dodge opacity-30 pointer-events-none"></div>

            <div className="relative z-10 space-y-8">
              <div className="flex items-center space-x-2.5">
                <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  <Calculator className="h-5 w-5 text-emerald-400" />
                </div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
                  HASIL KALKULASI RISIKO
                </span>
              </div>

              {/* Lot size output (Main display) */}
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                  Rekomendasi Ukuran Lot
                </span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
                    {lotSize}
                  </span>
                  <span className="text-lg font-mono font-bold text-emerald-400 uppercase tracking-widest">
                    LOT
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed pt-2">
                  Gunakan lot size ini pada aplikasi MetaTrader 4 atau MetaTrader 5 untuk membatasi risiko kerugian maksimal Anda.
                </p>
              </div>

              {/* Stats values */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/60">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                    TOTAL RISIKO ($)
                  </span>
                  <span className="text-lg font-mono font-bold text-white">
                    ${riskAmount.toFixed(2)}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                    RISIKO PERSEN
                  </span>
                  <span className="text-lg font-mono font-bold text-emerald-400">
                    {riskPercent}%
                  </span>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-[11px] text-slate-400 leading-relaxed font-sans flex items-start gap-2">
                <span className="text-emerald-500 text-sm leading-none mt-0.5">✓</span>
                <span>
                  Lot ini memastikan jika SL Anda tersentuh, Anda hanya kehilangan maksimal <strong>${riskAmount.toFixed(2)}</strong> dari seluruh saldo Anda.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setBalance(1000);
                setRiskPercent(1);
                setStopLoss(20);
                setSelectedPair('XAUUSD');
              }}
              className="mt-8 w-full py-3 bg-brand-card hover:bg-brand-card-light text-slate-300 hover:text-white border border-slate-800 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all relative z-10"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Kalkulator</span>
            </button>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
