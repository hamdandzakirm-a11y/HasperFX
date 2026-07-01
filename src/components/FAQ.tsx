import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'Apakah grup Hasper Trade Society benar-benar gratis seumur hidup?',
      answer: 'Ya, 100% GRATIS. Kami tidak pernah memungut biaya langganan bulanan, biaya bimbingan, atau komisi tersembunyi. Akses VIP Anak Emas HasperFX diberikan gratis seumur hidup selama Anda aktif bertransaksi menggunakan akun broker partner resmi kami.'
    },
    {
      id: 'faq-2',
      question: 'Apakah Hasper FX melayani jasa titip dana atau joki trading?',
      answer: 'TIDAK. Kami menentang keras segala bentuk titip dana, akun joki, bagi hasil profit, atau skema investasi bodong sejenisnya. Fokus utama Hasper Trade Society adalah memberikan literasi dan edukasi murni (SMC & Liquidity concepts) agar Anda bisa menjadi trader independen yang sukses mengelola akun pribadi Anda sendiri.'
    },
    {
      id: 'faq-3',
      question: 'Apa itu strategi BRG & OTE Scalping?',
      answer: 'BRG (Breaker Rejection Gap) dan OTE (Optimal Trade Entry) adalah metodologi scalping presisi tinggi yang menggabungkan konsep Smart Money Concepts (SMC) dan analisis likuiditas institusi besar. Tujuannya adalah mendeteksi manipulasi market demi mendapatkan sniper entry dengan Stop Loss sangat ketat (< 5 pips) dan Risk-Reward ratio lebar.'
    },
    {
      id: 'faq-4',
      question: 'Broker partner apa yang digunakan dan apakah aman?',
      answer: 'Kami bermitra dengan broker global bereputasi tinggi yang memiliki lisensi internasional resmi, spread sangat tipis (raw spread), komisi rendah, dan proses deposit & withdraw instan via bank lokal Indonesia. Hal ini krusial untuk memastikan eksekusi order scalping Anda berjalan lancar tanpa slip.'
    },
    {
      id: 'faq-5',
      question: 'Saya pemula dan tidak mengerti forex sama sekali, apakah bisa ikut?',
      answer: 'Sangat bisa. Di dalam komunitas Hasper Trade Society, kami menyediakan materi bimbingan berjenjang mulai dari tingkat dasar (pengenalan pips, lot, tren) hingga tingkat lanjut (SMC, OTE, psikologi trading). Semua dikemas dalam modul video pendek, PDF, dan sesi live Q&A interaktif.'
    }
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#161B26]/30 relative border-t border-slate-800/50">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-semibold text-blue-500 tracking-wider uppercase block mb-3">
            PERTANYAAN UMUM (FAQ)
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Masih Ragu? Temukan{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-500 font-bold">
              Jawaban Anda Disini
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans">
            Kami menjunjung tinggi kejujuran dan transparansi. Berikut adalah beberapa jawaban atas pertanyaan paling umum dari calon trader komunitas Hasper FX.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'bg-[#161B26] border-blue-500/30 shadow-lg shadow-blue-500/5'
                    : 'bg-[#161B26]/40 border-slate-800 hover:border-slate-700/60'
                }`}
              >
                {/* Trigger bar */}
                <button
                  type="button"
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className={`h-5 w-5 flex-shrink-0 transition-colors ${isExpanded ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`h-8 w-8 rounded-full bg-[#0B0F19] border border-slate-850 flex items-center justify-center text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-blue-400 border-blue-500/20' : ''}`}>
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                {/* Animated Answer panel */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-800/40 text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
