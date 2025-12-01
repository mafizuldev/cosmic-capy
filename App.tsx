import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tokenomics from './components/Tokenomics';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import HowToBuy from './components/HowToBuy';
import Community from './components/Community';
import FAQ from './components/FAQ';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f0518] text-white overflow-x-hidden selection:bg-pink-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Community />
        <HowToBuy />
        <Tokenomics />
        <Roadmap />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;