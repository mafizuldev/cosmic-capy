import React from 'react';
import { TICKER, CONTRACT_ADDRESS } from '../constants';
import { Copy, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    alert("Contract copied! See you on the moon 🚀");
  };

  return (
    <div id="about" className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-75"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-150"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 text-center md:text-left z-10">
          <div className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
            <span className="text-cyan-400 font-bold">New</span> <span className="text-gray-300">The most chill token on chain</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="block text-white">Join the</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
              Cosmic Revolution
            </span>
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-lg mx-auto md:mx-0 mb-8 leading-relaxed">
            $CAPY isn't just a token; it's a lifestyle. Powered by pure chill vibes and community strength. 
            No utility? No problem. We have memes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 shadow-lg shadow-purple-500/40 transition-all transform hover:scale-105">
              Buy {TICKER} <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-white bg-white/10 border border-white/20 hover:bg-white/20 backdrop-blur-md transition-all">
              View Chart
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center md:justify-start gap-2 text-sm text-gray-400">
             <span className="font-mono bg-black/30 px-3 py-2 rounded border border-white/10 hidden sm:inline-block">
               {CONTRACT_ADDRESS}
             </span>
             <button onClick={copyToClipboard} className="p-2 hover:text-white transition-colors" title="Copy Contract">
               <Copy className="h-5 w-5" />
             </button>
          </div>
        </div>

        <div className="w-full md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
           {/* Floating Image */}
           <div className="relative w-80 h-80 md:w-[500px] md:h-[500px]">
              <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Cosmic Capy Mascot" 
                className="rounded-3xl shadow-2xl shadow-cyan-500/20 w-full h-full object-cover transform rotate-3 hover:rotate-0 transition-all duration-700 border-4 border-white/10"
              />
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 glass-panel p-4 rounded-2xl animate-bounce duration-[3000ms]">
                <span className="text-4xl">🚀</span>
              </div>
              <div className="absolute -bottom-5 -left-5 glass-panel p-4 rounded-2xl animate-bounce delay-700 duration-[4000ms]">
                <span className="text-4xl">💎</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;