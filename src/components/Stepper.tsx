import { motion } from 'motion/react';
import { UserPlus, Wallet, Send, ShieldAlert, Copy, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

interface StepperProps {
  telegramUrl: string;
}

export default function Stepper({ telegramUrl }: StepperProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const brokerLink = 'https://hasperfx.broker-partner.com/join-vip';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(brokerLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const steps = [
    {
      number: 1,
      title: 'Daftar Akun Broker Partner',
      subtitle: 'Registrasi Resmi via Link Afiliasi',
      description: 'Lakukan pendaftaran akun trading MT4/MT5 melalui link broker partner resmi kami yang terpercaya, aman, dan berlisensi global.',
      badge: 'Registrasi Cepat',
      icon: UserPlus,
      color: 'bg-blue-600',
      textColor: 'text-blue-400',
      glowColor: 'shadow-blue-500/25',
      actionElement: (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4 w-full">
          <button
            onClick={handleCopyLink}
            className="flex items-center justify-between gap-2.5 px-4 py-3 bg-brand-dark hover:bg-brand-card-light border border-slate-800 rounded-xl text-xs font-mono font-bold text-slate-300 hover:text-white transition-colors flex-1"
          >
            <span className="truncate">{brokerLink}</span>
            <span className="flex items-center gap-1 text-blue-400">
              {copiedLink ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy'}</span>
            </span>
          </button>
          <a
            href={brokerLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
          >
            <span>Buka Link</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      ),
    },
    {
      number: 2,
      title: 'Lakukan Deposit / Pendanaan',
      subtitle: 'Dana 100% Milik Anda Sendiri',
      description: 'Isi saldo akun trading Anda sesuai kebutuhan modal Anda. Tidak ada biaya pendaftaran, dana deposit sepenuhnya milik Anda dan dapat ditarik kembali kapan saja.',
      badge: 'Bebas Biaya',
      icon: Wallet,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-400',
      glowColor: 'shadow-emerald-500/25',
      actionElement: (
        <div className="mt-4 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-xs text-slate-400 leading-relaxed font-sans flex items-start gap-2.5 max-w-lg">
          <ShieldAlert className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Keamanan Terjamin:</strong> Hasper Trade Society tidak mengelola dana Anda. Deposit dilakukan langsung ke broker global terpercaya. Anda memiliki kendali penuh atas dana Anda.
          </span>
        </div>
      ),
    },
    {
      number: 3,
      title: 'Verifikasi ID & Masuk Grup VIP',
      subtitle: 'Unlock Akses Seumur Hidup (Lifetime)',
      description: 'Kirim nomor Account ID Anda ke Telegram Customer Service kami untuk proses verifikasi. Setelah disetujui, Anda langsung mendapatkan link VIP Grup seumur hidup gratis.',
      badge: 'Instan Approve',
      icon: Send,
      color: 'bg-amber-600',
      textColor: 'text-amber-400',
      glowColor: 'shadow-amber-500/25',
      actionElement: (
        <div className="mt-4">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>Kirim ID ke Telegram CS</span>
          </a>
        </div>
      ),
    },
  ];

  return (
    <section id="vip-anak-emas" className="py-24 bg-brand-card relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Grid */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-mono mb-4 animate-pulse"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>EXCLUSIVES VIP PROGRAM</span>
          </motion.div>
          
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Cara Bergabung VIP{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-500 font-bold glow-gold">
              Anak Emas HasperFX
            </span>
          </h2>
          
          <p className="text-slate-400 text-sm sm:text-base mt-4 font-sans">
            Kami menyediakan program VIP premium 100% GRATIS tanpa biaya langganan bulanan. Cukup ikuti 3 langkah mudah berikut untuk mengamankan lifetime access Anda sekarang.
          </p>
        </div>

        {/* Vertical Stepper layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical central line (desktop only) */}
          <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-gradient-to-b from-blue-500/30 via-emerald-500/30 to-amber-500/30 hidden md:block"></div>

          {/* Steps container */}
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="flex flex-col md:flex-row items-start gap-6 md:gap-10 relative"
              >
                {/* Step Circle Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`h-20 w-20 rounded-3xl ${step.color} border border-slate-700/30 flex items-center justify-center text-white shadow-xl ${step.glowColor} transition-transform hover:rotate-6 duration-300`}>
                    <step.icon className="h-8 w-8" />
                  </div>
                  {/* Step counter tag */}
                  <div className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-brand-dark border border-slate-700 text-white flex items-center justify-center text-xs font-mono font-bold shadow">
                    {step.number}
                  </div>
                </div>

                {/* Step Description Card */}
                <div className="flex-1 bg-brand-dark border border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-xl hover:border-slate-700 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${step.number === 1 ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : step.number === 2 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                      {step.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{step.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed max-w-2xl font-sans">
                    {step.description}
                  </p>

                  {/* Step Actions */}
                  {step.actionElement}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Master CTA box below steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-blue-900/20 via-slate-900/40 to-amber-900/20 border border-slate-800 p-8 rounded-3xl mt-16 text-center max-w-3xl mx-auto shadow-2xl relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-4 py-1 rounded-full text-xs font-mono font-bold">
            PROMOSI TERBATAS SEUMUR HIDUP
          </div>
          <h3 className="font-display font-bold text-2xl text-white mb-3 mt-2">
            Mulai Trading Berstandar Institusi Hari Ini
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl mx-auto font-sans">
            Bergabunglah dengan ratusan trader mandiri yang telah mencetak konsistensi di market bersama Anak Emas HasperFX. Pendaftaran gratis hanya dibuka minggu ini.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Sparkles className="h-4.5 w-4.5" />
              <span>Daftar VIP Anak Emas</span>
            </a>
            <a
              href="#kalkulator"
              className="w-full sm:w-auto flex items-center justify-center text-slate-300 hover:text-white text-xs font-mono font-bold px-6 py-3.5 rounded-xl hover:bg-slate-800/50 transition-colors"
            >
              Uji Kalkulator Pip
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
