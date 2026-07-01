import { motion } from 'motion/react';
import { Quote, MessageCircle, Star, ArrowUpRight, TrendingUp } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 'testi-1',
      name: 'Rian Pratama',
      username: '@rian_pratama',
      profitPips: 155,
      profitPercent: 45,
      strategy: 'BRG Scalping',
      pair: 'XAUUSD (Gold)',
      review: 'Bimbingan Bang Hasper bener-bener membuka mata saya tentang likuiditas market. Konsep BRG Scalping tajam banget, dapet sniper entry di pucuk. Makasih banyak Bang!',
      date: 'Hari Ini',
      avatarUrl: 'https://picsum.photos/seed/user1/100/100'
    },
    {
      id: 'testi-2',
      name: 'Ahmad Fauzi',
      username: '@fauzitrader',
      profitPips: 92,
      profitPercent: 28,
      strategy: 'OTE Precision',
      pair: 'GBPUSD',
      review: 'Gokil sih OTE Precision nya! SL tipis banget cuma 4 pips tapi target TP puluhan pips. Disini pure edukasi mandiri, no joki titip dana, bener-bener ngebangun karakter trader.',
      date: 'Kemarin',
      avatarUrl: 'https://picsum.photos/seed/user2/100/100'
    },
    {
      id: 'testi-3',
      name: 'Siti Rahma',
      username: '@rahma_fx',
      profitPips: 110,
      profitPercent: 34,
      strategy: 'Daily Signal',
      pair: 'EURUSD',
      review: 'Sinyalnya rapi dan komplit dengan mapping SMC. Jadi saya ga cuma dapet profit tapi juga paham alasan logis dibalik entry tersebut. Sangat rekomen untuk pemula di TikTok!',
      date: '3 hari lalu',
      avatarUrl: 'https://picsum.photos/seed/user3/100/100'
    },
    {
      id: 'testi-4',
      name: 'Hendra Wijaya',
      username: '@hendra_gold',
      profitPips: 320,
      profitPercent: 95,
      strategy: 'Gold Hunter',
      pair: 'XAUUSD (Gold)',
      review: 'Akun VIP Anak Emas HasperFX bener-bener ngebantu akun saya keluar dari masa drawndown. Setup Gold Hunter-nya ngeri banget akurasinya. Komunitas gratis terbaik se-Indonesia!',
      date: '4 hari lalu',
      avatarUrl: 'https://picsum.photos/seed/user4/100/100'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0B0F19] relative">
      {/* Background neon circles */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold text-emerald-500 tracking-wider uppercase block mb-3">
            BUKTI PROFIT KOMUNITAS (SOCIAL PROOF)
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Hasil Trading Bersama{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-500 font-bold glow-green">
              Hasper Trade Society
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans">
            Lihat apa yang dikatakan anggota komunitas kami. Profit konsisten didapatkan dari hasil bimbingan edukasi mandiri, bukan titip dana atau beli bot sampah.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-[#161B26] border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl hover:border-slate-700/60 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Testimonial Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center space-x-3.5">
                    <img
                      src={testimonial.avatarUrl}
                      alt={testimonial.name}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 rounded-2xl object-cover border border-slate-700/50"
                    />
                    <div>
                      <h3 className="font-display font-bold text-white leading-none">
                        {testimonial.name}
                      </h3>
                      <span className="text-xs text-slate-500 font-mono mt-1 block">
                        {testimonial.username}
                      </span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>

                {/* Profit Highlighting Card */}
                <div className="bg-[#0B0F19] border border-slate-800 rounded-2xl p-4 mb-6 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      PASANGAN ASSET
                    </span>
                    <span className="text-sm font-semibold text-slate-200 mt-1 font-display">
                      {testimonial.pair}
                    </span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      TOTAL KEUNTUNGAN
                    </span>
                    <span className="text-base font-mono font-bold text-emerald-400 mt-1 flex items-center justify-end gap-1">
                      <TrendingUp className="h-4 w-4" />
                      +{testimonial.profitPips} Pips ({testimonial.profitPercent}%)
                    </span>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans relative">
                  <Quote className="absolute -top-3 -left-3 h-8 w-8 text-slate-800/50 pointer-events-none" />
                  <span className="relative z-10">{testimonial.review}</span>
                </p>
              </div>

              {/* Card Footer Info */}
              <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                  {testimonial.strategy}
                </span>
                <span>{testimonial.date}</span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Bottom Social Proof Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 text-center bg-[#161B26]/50 border border-slate-800/80 rounded-3xl p-6 max-w-xl mx-auto flex items-center justify-center space-x-4 flex-col sm:flex-row gap-4"
        >
          <div className="bg-blue-600/10 p-3.5 rounded-2xl border border-blue-500/25">
            <MessageCircle className="h-6 w-6 text-blue-400" />
          </div>
          <div className="text-left">
            <h4 className="text-white font-bold font-display text-base">
              Punya screenshot profit bimbingan HasperFX?
            </h4>
            <p className="text-slate-400 text-xs mt-1 font-sans">
              Kirimkan ulasan dan pencapaian Anda ke admin di Telegram untuk ditampilkan di website ini!
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
