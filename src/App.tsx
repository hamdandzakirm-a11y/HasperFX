import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import LatestSetups from './components/LatestSetups';
import TradingCalculator from './components/TradingCalculator';
import Stepper from './components/Stepper';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';

export default function App() {
  // Configurable CS Username state (default is DeatrisRosenaSilva)
  const [csUsername, setCsUsername] = useState('DeatrisRosenaSilva');
  
  // Theme state (default is midnight slate)
  const [theme, setTheme] = useState('midnight');

  // Dynamically constructed Telegram CTA link (safely removing leading '@' symbols)
  const sanitizedUsername = csUsername.trim().replace(/^@+/, '');
  const telegramUrl = `https://t.me/${sanitizedUsername}?text=Halo%20Bang%20Hasper%2C%20saya%20baru%20lihat%20website%20Hasper%20Trade%20Society%20dan%20tertarik%20untuk%20daftar%20Anak%20Emas.`;

  return (
    <div data-theme={theme} className="bg-brand-dark text-[#F8FAFC] min-h-screen relative font-sans antialiased overflow-x-hidden selection:bg-blue-600/30 selection:text-white transition-colors duration-500">
      {/* Dynamic Navbar */}
      <Navbar telegramUrl={telegramUrl} />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          telegramUrl={telegramUrl}
        />

        {/* Features / Value Proposition Section */}
        <Features />

        {/* Signal & Setup Precision Section */}
        <LatestSetups />

        {/* VIP Stepper/Enrollment Pathway Section ("Anak Emas HasperFX") */}
        <Stepper telegramUrl={telegramUrl} />

        {/* Interactive Pip & Lot Risk Calculator */}
        <TradingCalculator />

        {/* Testimonials Profit Proof Section */}
        <Testimonials />

        {/* FAQ Accordion Section */}
        <FAQ />
      </main>

      {/* Corporate Disclaimer Footer */}
      <Footer />

      {/* Interactive Theme Switched Background Customizer */}
      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
    </div>
  );
}
