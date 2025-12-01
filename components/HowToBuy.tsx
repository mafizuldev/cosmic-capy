import React from 'react';
import { Wallet, ArrowRightLeft, Coins, Rocket } from 'lucide-react';

const steps = [
  {
    icon: <Wallet className="h-8 w-8 text-pink-500" />,
    title: "Create Wallet",
    description: "Download MetaMask or your preferred wallet from the app store or google chrome extension for free."
  },
  {
    icon: <Coins className="h-8 w-8 text-cyan-400" />,
    title: "Get ETH",
    description: "Have ETH in your wallet to switch to $CAPY. If you don’t have any, you can buy directly on MetaMask, transfer from another wallet, or buy on another exchange and send it to your wallet."
  },
  {
    icon: <ArrowRightLeft className="h-8 w-8 text-yellow-400" />,
    title: "Go to Uniswap",
    description: "Connect to Uniswap. Go to app.uniswap.org in google chrome or on the browser inside your Metamask app. Connect your wallet. Paste the $CAPY token address into Uniswap, select Cosmic Capy, and confirm."
  },
  {
    icon: <Rocket className="h-8 w-8 text-purple-500" />,
    title: "Swap for $CAPY",
    description: "Switch ETH for $CAPY. We have ZERO taxes so you don’t need to worry about buying with a specific slippage, although you may need to use slippage during times of market volatility."
  }
];

const HowToBuy: React.FC = () => {
  return (
    <div id="how-to-buy" className="py-24 bg-gradient-to-b from-[#0f0518] to-[#1a0b2e] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Buy</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to join the Capy revolution? Follow these simple steps to get your hands on some $CAPY.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-pink-500/30 transition-all duration-300 hover:-translate-y-2 group">
              <div className="mb-4 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/10">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowToBuy;