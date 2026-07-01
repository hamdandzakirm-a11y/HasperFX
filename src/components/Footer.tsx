import { TrendingUp, Send, Instagram, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0F19] border-t border-slate-800/80 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top grid info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-slate-800/60">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="bg-blue-600 p-2 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/15">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg leading-tight tracking-wider text-white">
                  HASPER <span className="text-blue-500">FX</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase leading-none">
                  Trade Society
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm font-sans">
              Hasper Trade Society adalah ekosistem bimbingan dan analisis trading Forex non-komersial. Kami berkomitmen menyebarkan edukasi objektif, mandiri, dan bebas joki untuk masyarakat Indonesia.
            </p>
          </div>

          {/* Nav links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Akses Cepat
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">
                  Home / Beranda
                </a>
              </li>
              <li>
                <a href="#keahlian" className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">
                  Keahlian SMC & OTE
                </a>
              </li>
              <li>
                <a href="#live-setup" className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">
                  Analisa Live Setup
                </a>
              </li>
              <li>
                <a href="#vip-anak-emas" className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors">
                  Program VIP Anak Emas
                </a>
              </li>
            </ul>
          </div>

          {/* Social connections Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-widest">
              Terhubung Dengan Hasper
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              Ikuti akun media sosial kami untuk mendapatkan analisis live gratis harian di TikTok dan mapping setup tercepat di Telegram.
            </p>
            
            {/* Social Buttons */}
            <div className="flex items-center space-x-3.5 pt-1">
              
              {/* TikTok */}
              <a
                href="https://tiktok.com/@hasper_trade_society"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-[#161B26] hover:bg-slate-850 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                aria-label="Follow HasperFX on TikTok"
              >
                <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.18 1.13 1.22 2.7 1.95 4.34 2.1l-.02 3.84c-1.46-.01-2.92-.35-4.24-1.01-.28-.14-.54-.31-.8-.49v6.52c.04 2.74-.91 5.48-2.91 7.37-2.18 2.02-5.4 2.66-8.19 1.65-2.81-1.02-4.83-3.69-5.18-6.7-.49-4.13 2.14-8.08 6.18-9.04.59-.14 1.2-.21 1.81-.21v3.91c-.44.02-.88.1-1.31.25-1.57.53-2.61 2.13-2.45 3.79.16 1.7 1.48 3.06 3.16 3.19 1.79.14 3.42-1.06 3.71-2.82.07-.43.08-.87.07-1.3V0h3.58z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/hasper_trade_society"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-[#161B26] hover:bg-slate-850 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                aria-label="Follow HasperFX on Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>

              {/* Telegram Channel */}
              <a
                href="https://t.me/hasper_trade_society"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-[#161B26] hover:bg-slate-850 border border-slate-800 hover:border-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                aria-label="Join HasperFX Telegram Channel"
              >
                <Send className="h-4.5 w-4.5" />
              </a>

            </div>
          </div>

        </div>

        {/* High Risk Legal Warning Block */}
        <div className="py-10 border-b border-slate-800/40 text-[11px] leading-relaxed text-slate-500 space-y-3.5 font-sans">
          <div className="flex items-center space-x-2 text-rose-500/80 font-bold uppercase tracking-widest font-mono">
            <AlertTriangle className="h-4 w-4" />
            <span>High Risk Warning & Legal Disclaimer</span>
          </div>
          <p>
            <strong>Peringatan Risiko Tinggi:</strong> Perdagangan berjangka komoditas dan valuta asing (Forex Trading) melibatkan risiko kerugian finansial yang signifikan dan mungkin tidak cocok untuk semua kalangan investor. Penggunaan leverage tinggi dapat menguntungkan sekaligus dapat merugikan Anda secara instan. Kinerja historis (past performance) atau hasil ulasan profit pips dari komunitas kami di masa lalu tidak menjamin atau mencerminkan kepastian hasil trading Anda di masa depan.
          </p>
          <p>
            Hasper Trade Society bukanlah perusahaan pialang, bursa berjangka, penasihat investasi berlisensi OJK/Bappebti, atau pengelola dana pihak ketiga. Semua modul materi edukasi, live analisis, map setup, dan sinyal harian gratis yang dibagikan murni bertujuan untuk tujuan penyebaran informasi pendidikan dan referensi akademis secara objektif. Segala tindakan transaksi beli/jual serta keputusan finansial yang Anda ambil sepenuhnya merupakan tanggung jawab pribadi Anda secara mandiri (Do Your Own Research).
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-600">
          <p>© {currentYear} Hasper Trade Society. All rights reserved.</p>
          <div className="flex items-center space-x-1.5 text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Secure TLS MT4/MT5 Integration</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
