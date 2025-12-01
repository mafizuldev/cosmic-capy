import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { TokenomicData } from '../types';

const data: TokenomicData[] = [
  { name: 'Liquidity Pool', value: 50, fill: '#FF00FF' }, // Magenta
  { name: 'Community Rewards', value: 30, fill: '#00FFFF' }, // Cyan
  { name: 'Marketing', value: 10, fill: '#FFFF00' }, // Yellow
  { name: 'Dev Team', value: 5, fill: '#BF40BF' }, // Purple
  { name: 'Charity', value: 5, fill: '#FFFFFF' }, // White
];

const Tokenomics: React.FC = () => {
  return (
    <div id="tokenomics" className="py-24 bg-[#0f0518] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Tokenomics
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Perfectly balanced, as all things should be. No taxes, no worries, just pure capybara economics.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-around glass-panel p-8 rounded-3xl border border-white/5">
          <div className="w-full md:w-1/2 h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e1e2f', border: '1px solid #333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-12 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Allocation Breakdown</h3>
            {data.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors border border-white/5">
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: item.fill }}></div>
                  <span className="font-semibold text-lg">{item.name}</span>
                </div>
                <span className="font-bold text-xl">{item.value}%</span>
              </div>
            ))}
            <div className="mt-8 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-center">
              <p className="text-cyan-400 font-bold text-lg">Total Supply: 1,000,000,000 $CAPY</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tokenomics;