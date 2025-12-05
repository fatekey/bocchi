import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import DemoSection from './components/DemoSection';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-deep-dark text-white font-sans selection:bg-neon-pink selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <DemoSection />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;