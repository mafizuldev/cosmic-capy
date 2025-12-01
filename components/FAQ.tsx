import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CONTRACT_ADDRESS } from '../constants';

const faqs = [
  {
    question: "What is the contract address?",
    answer: `The contract address is ${CONTRACT_ADDRESS}. Always verify you are interacting with the correct contract before buying.`
  },
  {
    question: "When is the launch?",
    answer: "We are already live! You can buy $CAPY on Uniswap right now. Check the 'How to Buy' section for details."
  },
  {
    question: "What are the taxes?",
    answer: "0/0. That means zero buy tax and zero sell tax. We believe in complete freedom for our holders."
  },
  {
    question: "Is Liquidity Locked?",
    answer: "Yes, liquidity has been burned and ownership renounced. The project is 100% community owned and safe."
  },
  {
    question: "How can I contact the team?",
    answer: "Join our Telegram community! The team is active 24/7 and ready to answer any questions you might have."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="faq" className="py-24 bg-[#050208]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-cyan-400">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="glass-panel rounded-xl overflow-hidden border border-white/5 transition-all duration-300"
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg text-white">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-pink-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </button>
              <div 
                className={`px-6 text-gray-400 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;