import { motion } from 'motion/react';
import { Send, Users, TrendingUp, DollarSign, ShieldCheck } from 'lucide-react';

interface HeroProps {
  telegramUrl: string;
}

export default function Hero({ telegramUrl }: HeroProps) {
  // Static stats for premium social proof
  const stats = [
    { id: 'stat-members', label: 'Members Community', value: '12,400+', icon: Users, color: 'text-blue-500' },
    { id: 'stat-rate', label: 'Avg Win Rate', value: '87.4%', icon: TrendingUp, color: 'text-emerald-500' },
    { id: 'stat-pips', label: 'Total Pip Gains', value: '+45,200', icon: DollarSign, color: 'text-amber-400' },
  ];

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden grid-bg"
    >
      {/* Subtle professional workspace background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: "url('/src/assets/images/trading_workspace_bg_1782646777836.jpg')" }}
      ></div>

      {/* Glow overlays */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
            {/* VIP Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/15 to-amber-500/15 border border-blue-500/30 px-4 py-1.5 rounded-full mx-auto lg:mx-0 w-fit"
            >
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-semibold text-blue-300 tracking-wider font-mono">
                HASPER TRADE SOCIETY VIP PROGRAM
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight"
            >
              Grup Sinyal & Edukasi Forex{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-blue-500 to-emerald-400 glow-blue">
                100% Gratis
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans"
            >
              Dibimbing langsung oleh <span className="text-white font-semibold">Hasper</span>, seorang Technical Analyst & Forex Educator. Kuasai pasar secara mandiri tanpa sistem joki atau bagi hasil.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-blue-600/30 transition-all transform hover:-translate-y-1 hover:scale-102 cursor-pointer"
              >
                <Send className="h-5 w-5" />
                <span>Gabung Komunitas Gratis</span>
              </a>
              <a
                href="#vip-anak-emas"
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-slate-800/80 hover:bg-slate-700/80 text-white border border-slate-700 font-semibold text-base px-8 py-4 rounded-full transition-all transform hover:-translate-y-0.5"
              >
                <span>Daftar VIP Anak Emas</span>
                <span className="text-amber-400 font-mono">→</span>
              </a>
            </motion.div>
          </div>

          {/* Hero Visual Block */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-[340px] lg:max-w-[360px]"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl blur-2xl opacity-10 pointer-events-none animate-pulse"></div>

               {/* Main Card */}
              <div className="relative bg-brand-card border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl p-3.5">
                
                {/* Visual Top Area: Founder Portrait */}
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-slate-950">
                  <img
                    src="/src/assets/images/hasper_portrait_1782646794935.jpg"
                    alt="Hasper Trade Society Founder"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161B26] via-transparent to-transparent"></div>
                  
                  {/* Floating Terminal Widget inside Portrait */}
                  <div className="absolute bottom-3 left-3 right-3 bg-[#0B0F19]/90 backdrop-blur-md border border-slate-800/80 p-2 px-3 rounded-xl flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
                        LIVE MENTORING
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400">
                      Hasper FX Room
                    </span>
                  </div>
                </div>

                {/* Info Text below Portrait */}
                <div className="px-1 pb-1">
                  <h3 className="font-display font-bold text-lg text-white flex items-center justify-between">
                    <span>Hasper FX</span>
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono">
                      FOUNDER & EDUCATOR
                    </span>
                  </h3>
                  <p className="text-slate-400 text-[11px] mt-1 leading-relaxed font-sans">
                    Berpengalaman lebih dari 5 tahun di pasar finansial, spesialisasi SMC (Smart Money Concepts) & Institutional Liquidity.
                  </p>
                </div>
              </div>

              {/* Float Card 1: Win Rate Display */}
              <div className="absolute -top-4 -right-4 bg-brand-card/95 backdrop-blur-md border border-slate-700/50 p-3 rounded-2xl shadow-xl hidden sm:block transform hover:scale-105 transition-transform">
                <div className="text-[10px] font-mono text-slate-400">VIP Signal Acc.</div>
                <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">87.4% WR</div>
                <div className="flex items-center space-x-1 mt-1 text-[9px] text-emerald-500 font-semibold">
                  <span>● verified by HasperFX</span>
                </div>
              </div>

              {/* Float Card 2: Strategy tags */}
              <div className="absolute -bottom-4 -left-4 bg-brand-card/95 backdrop-blur-md border border-slate-700/50 p-3.5 rounded-2xl shadow-xl hidden sm:block transform hover:scale-105 transition-transform">
                <div className="text-[10px] font-mono text-slate-400">Elite Strategy</div>
                <div className="text-xs font-bold text-blue-400 mt-1 font-display">BRG & OTE Scalping</div>
                <div className="text-[9px] text-slate-400 mt-0.5 leading-none">Institutional Precision</div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="mt-20 border-t border-slate-800/60 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-brand-card/50 border border-slate-800/80 p-6 rounded-2xl flex items-center space-x-4 hover:border-slate-700/60 transition-colors"
              >
                <div className="bg-brand-card-light p-3 rounded-xl flex items-center justify-center">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-bold text-white font-mono leading-none">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-400 mt-1.5 font-medium tracking-wider uppercase font-sans">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
