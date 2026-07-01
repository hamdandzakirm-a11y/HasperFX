import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, CheckCircle, Clock, Eye, Lock, ArrowUpRight, TrendingDown } from 'lucide-react';
import { TradingSetup } from '../types';

export default function LatestSetups() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'TP HIT' | 'RUNNING'>('ALL');

  const setups: TradingSetup[] = [
    {
      id: 'setup-1',
      pair: 'XAUUSD (Gold)',
      type: 'BUY LIMIT',
      entryPrice: '2324.50',
      targetPrice: '2345.00',
      stopLoss: '2318.00',
      pips: 205,
      status: 'TP HIT',
      strategy: 'BRG Scalping',
      chartUrl: 'https://picsum.photos/seed/setup1/800/500?blur=1',
      timestamp: 'Yesterday, 14:20'
    },
    {
      id: 'setup-2',
      pair: 'GBPUSD',
      type: 'SELL LIMIT',
      entryPrice: '1.26850',
      targetPrice: '1.25900',
      stopLoss: '1.27150',
      pips: 95,
      status: 'TP HIT',
      strategy: 'OTE Precision',
      chartUrl: 'https://picsum.photos/seed/setup2/800/500?blur=1',
      timestamp: '2 days ago'
    },
    {
      id: 'setup-3',
      pair: 'EURUSD',
      type: 'BUY LIMIT',
      entryPrice: '1.08200',
      targetPrice: '1.09100',
      stopLoss: '1.07950',
      pips: 45,
      status: 'RUNNING',
      strategy: 'Daily Signal',
      chartUrl: 'https://picsum.photos/seed/setup3/800/500?blur=1',
      timestamp: 'Active Now'
    },
    {
      id: 'setup-4',
      pair: 'XAUUSD (Gold)',
      type: 'SELL',
      entryPrice: '2340.00',
      targetPrice: '2320.00',
      stopLoss: '2346.00',
      pips: 200,
      status: 'TP HIT',
      strategy: 'Gold Hunter',
      chartUrl: 'https://picsum.photos/seed/setup4/800/500?blur=1',
      timestamp: '3 days ago'
    }
  ];

  const filteredSetups = setups.filter(setup => {
    if (activeFilter === 'ALL') return true;
    return setup.status === activeFilter;
  });

  return (
    <section id="live-setup" className="py-24 bg-brand-dark relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold text-blue-500 tracking-wider uppercase block mb-3">
              TRANSARANSI ANALISA & SIGNAL HISTORY
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Akurasi Setup Tradings{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-500 font-bold">
                Hasper Trade Society
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 font-sans">
              Kami tidak menyembunyikan loss atau memanipulasi riwayat. Berikut adalah rangkuman analisa teknikal SMC / OTE precision trading live yang dibagikan secara real-time di grup.
            </p>
          </div>

          {/* Filters */}
          <div className="flex bg-brand-card p-1.5 rounded-2xl border border-slate-800 self-start md:self-end">
            {(['ALL', 'TP HIT', 'RUNNING'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {filter === 'ALL' ? 'Semua Setup' : filter === 'TP HIT' ? 'TP Terpukul' : 'Sedang Berjalan'}
              </button>
            ))}
          </div>
        </div>

        {/* Setup Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredSetups.map(setup => (
              <motion.div
                key={setup.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-brand-card border border-slate-850 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between"
              >
                {/* Header info */}
                <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-850">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-brand-card-light rounded-xl flex items-center justify-center font-mono font-extrabold text-sm text-blue-400 border border-slate-700/30">
                      {setup.pair.substring(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white leading-tight">
                        {setup.pair}
                      </h3>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                        {setup.strategy}
                      </span>
                    </div>
                  </div>

                  {/* Status Badges */}
                  <div className="flex flex-col items-end">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                      setup.status === 'TP HIT'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse'
                    }`}>
                      {setup.status}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 mt-1">
                      {setup.timestamp}
                    </span>
                  </div>
                </div>

                {/* Setup Details */}
                <div className="p-6 py-5 grid grid-cols-3 gap-4 bg-brand-card-light/40">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      ENTRY LEVEL
                    </span>
                    <span className="text-sm font-mono font-bold text-slate-200 mt-0.5">
                      {setup.entryPrice}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      TARGET (TP)
                    </span>
                    <span className="text-sm font-mono font-bold text-emerald-400 mt-0.5">
                      {setup.targetPrice}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      STOP LOSS (SL)
                    </span>
                    <span className="text-sm font-mono font-bold text-rose-400 mt-0.5">
                      {setup.stopLoss}
                    </span>
                  </div>
                </div>

                {/* Visual Chart Placeholder */}
                <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden border-t border-b border-slate-800">
                  <img
                    src={setup.chartUrl}
                    alt={`${setup.pair} Chart Mapping`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-30 hover:scale-102 transition-transform duration-500"
                  />
                  {/* Candlestick visual element in vector */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
                    <div className="w-full flex items-center justify-between opacity-50">
                      <TrendingUp className="h-20 w-20 text-blue-500/40" />
                      <TrendingDown className="h-16 w-16 text-emerald-500/40" />
                    </div>
                  </div>

                  {/* Blur Overlay & Callout to Join Telegram to view chart */}
                  <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[3px] flex flex-col items-center justify-center text-center p-4">
                    <Lock className="h-6 w-6 text-blue-400 mb-2" />
                    <span className="text-xs font-mono text-slate-300 font-bold tracking-wide">
                      ANALISA SMC CHART TERKUNCI
                    </span>
                    <span className="text-[10px] text-slate-400 max-w-[240px] mt-1 leading-normal font-sans">
                      Gabung Telegram Gratis untuk melihat pemetaan chart realtime secara HD.
                    </span>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="p-6 flex items-center justify-between border-t border-slate-850 bg-brand-card">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      HASIL SETUP
                    </span>
                    <span className="text-sm font-mono font-extrabold text-emerald-400 mt-0.5">
                      +{setup.pips} Pips Gain
                    </span>
                  </div>
                  <a
                    href="#vip-anak-emas"
                    className="flex items-center space-x-1 bg-slate-800/80 hover:bg-slate-700/80 text-white text-xs font-mono font-bold px-4 py-2.5 rounded-xl border border-slate-700/50 transition-colors"
                  >
                    <span>Dapatkan Signal Ini</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
