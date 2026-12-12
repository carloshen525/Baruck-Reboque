import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Coverage from './components/Coverage';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileQuickBar from './components/MobileQuickBar';
import { businessInfo } from './data/content';

export default function App() {
  useEffect(() => {
    document.title = `Guincho 24 Horas na Taquara | ${businessInfo.name}`;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        `Guincho Taquara RJ e reboque Jacarepaguá com atendimento 24 horas em Taquara e região. Solicite assistência veicular pelo WhatsApp.`
      );
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0c0e] text-white selection:bg-[#E51920] selection:text-white">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Benefits />
        <Coverage />
        <FinalCta />
      </main>

      <Footer />

      <FloatingWhatsApp />
      <MobileQuickBar />
    </div>
  );
}
