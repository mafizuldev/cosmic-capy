import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { RoadmapItem } from '../types';

const phases: RoadmapItem[] = [
  {
    phase: "Phase 1",
    title: "The Awakening",
    status: "completed",
    items: ["Website Launch", "Community Building", "Meme Contests", "Smart Contract Audit"]
  },
  {
    phase: "Phase 2",
    title: "Lift Off",
    status: "current",
    items: ["Marketing Push", "CoinGecko Listing", "10,000 Holders", "First CEX Listing"]
  },
  {
    phase: "Phase 3",
    title: "The Moon",
    status: "upcoming",
    items: ["Capy Merch Store", "NFT Collection", "Tier 1 CEX Listing", "Galactic Domination"]
  }
];

const Roadmap: React.FC = () => {
  return (
    <div id="roadmap" className="py-24 relative overflow-hidden">
        {/* Background gradient splash */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/30 rounded-full filter blur-[100px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Mission <span className="text-pink-500">Plan</span>
          </h2>
          <p className="text-gray-400">Where we're going, we don't need roads. Just a rocket.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {phases.map((phase, idx) => (
            <div 
              key={idx} 
              className={`relative p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2
                ${phase.status === 'current' 
                  ? 'bg-gradient-to-b from-purple-900/40 to-black border-purple-500 shadow-lg shadow-purple-500/20' 
                  : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
            >
              {phase.status === 'current' && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                  CURRENT PHASE
                </div>
              )}
              
              <div className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-widest">{phase.phase}</div>
              <h3 className="text-2xl font-bold text-white mb-6">{phase.title}</h3>
              
              <ul className="space-y-4">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start">
                    {phase.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-400 mr-3 flex-shrink-0" />
                    ) : phase.status === 'current' ? (
                      <Clock className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-600 mr-3 flex-shrink-0" />
                    )}
                    <span className={`${phase.status === 'completed' ? 'text-gray-300 line-through' : 'text-gray-200'}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;