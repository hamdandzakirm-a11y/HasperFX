import { motion } from 'motion/react';
import { Target, Ban, Zap, CheckCircle2, ChevronRight, Award } from 'lucide-react';

export default function Features() {
  const cards = [
    {
      id: 'feat-brg',
      title: 'BRG & OTE Scalping',
      tagline: 'Presisi Tingkat Institusi',
      description: 'Sistem trading scalping revolusioner yang menitikberatkan pada area Optimal Trade Entry (OTE) dan konsep Breaker Rejection Gap (BRG). Menjamin rasio risk-to-reward (RR) yang optimal dengan penempatan SL yang sangat ketat.',
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'from-blue-500/10 to-transparent',
      borderColor: 'group-hover:border-blue-500/50',
      bulletPoints: ['SMC (Smart Money Concepts)', 'Precision Entry < 5 Pips SL', 'Optimal Trade Entry (OTE)'],
    },
    {
      id: 'feat-nojoki',
      title: 'No Joki Trading',
      tagline: 'Membangun Trader Mandiri',
      description: 'Kami menentang keras akun joki, titip dana, atau skema investasi bodong. Fokus utama Hasper Trade Society adalah memberikan literasi dan edukasi murni agar Anda mampu memetakan pasar secara mandiri tanpa tergantung siapapun.',
      icon: Ban,
      color: 'text-amber-500',
      bgColor: 'from-amber-500/10 to-transparent',
      borderColor: 'group-hover:border-amber-500/50',
      bulletPoints: ['Edukasi 100% Bebas Joki', 'Analisis Teknikal Objektif', 'Psikologi & Money Management'],
    },
    {
      id: 'feat-sinyal',
      title: 'Sinyal Harian Gratis',
      tagline: 'Setup Akurasi Tinggi',
      description: 'Dapatkan market mapping harian, analisa teknikal terperinci, dan sinyal trading berkualitas tinggi untuk major pairs (EURUSD, GBPUSD, AUDUSD) serta XAUUSD (Gold). Semua dibagikan secara transparan beserta alasannya.',
      icon: Zap,
      color: 'text-emerald-500',
      bgColor: 'from-emerald-500/10 to-transparent',
      borderColor: 'group-hover:border-emerald-500/50',
      bulletPoints: ['Riset Harian & Mapping', 'Sinyal Real-Time Telegram', 'Catatan Evaluasi Transparan'],
    },
  ];

  return (
    <section id="keahlian" className="py-24 bg-brand-dark relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-mono mb-4"
          >
            <Award className="h-3 w-3" />
            <span>METODOLOGI ELITE HASPERFX</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Tiga Pilar Keahlian yang{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 font-bold">
              Mengubah Cara Anda Trading
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg mt-4 font-sans"
          >
            Kami membongkar rahasia pasar institusi agar Anda tidak lagi menjadi korban likuiditas pasar. Dapatkan bimbingan berstandar profesional secara gratis.
          </motion.p>
        </div>

        {/* 3-Column Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative bg-brand-card border border-slate-800 rounded-3xl p-8 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card top gradient indicator */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.id === 'feat-brg' ? 'from-blue-600 to-blue-400' : card.id === 'feat-nojoki' ? 'from-amber-600 to-amber-400' : 'from-emerald-600 to-emerald-400'} opacity-0 group-hover:opacity-100 transition-opacity rounded-t-3xl`}></div>

              <div>
                {/* Icon Circle */}
                <div className={`h-14 w-14 rounded-2xl bg-brand-card-light border border-slate-700/30 flex items-center justify-center mb-6 bg-gradient-to-br ${card.bgColor} transition-all duration-300 group-hover:scale-105`}>
                  <card.icon className={`h-6 w-6 ${card.color}`} />
                </div>

                {/* Tagline & Title */}
                <span className="text-xs font-mono font-semibold text-slate-400 tracking-wider uppercase block mb-1">
                  {card.tagline}
                </span>
                <h3 className="font-display font-bold text-xl text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                  {card.description}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="border-t border-slate-800/60 pt-5 mt-auto">
                <ul className="space-y-2.5">
                  {card.bulletPoints.map((point) => (
                    <li key={point} className="flex items-center text-xs text-slate-300 font-medium">
                      <CheckCircle2 className={`h-4 w-4 ${card.color} mr-2 flex-shrink-0`} />
                      <span className="font-sans">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center text-xs font-bold text-slate-300 group-hover:text-white transition-colors cursor-pointer">
                  <span>Pelajari Selengkapnya</span>
                  <ChevronRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
