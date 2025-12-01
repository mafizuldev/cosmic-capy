import React from 'react';
import { Twitter, MessageCircle, Github, Rocket } from 'lucide-react';
import { SOCIAL_LINKS, TOKEN_NAME, TICKER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050208] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Rocket className="h-6 w-6 text-pink-500 mr-2" />
              <span className="font-bold text-xl text-white">{TOKEN_NAME}</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              The chillest token in the known universe. Powered by memes and community.
            </p>
            <div className="flex space-x-4">
              <a href={SOCIAL_LINKS.twitter} className="bg-white/5 p-3 rounded-full hover:bg-white/10 text-gray-400 hover:text-cyan-400 transition-all">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.telegram} className="bg-white/5 p-3 rounded-full hover:bg-white/10 text-gray-400 hover:text-cyan-400 transition-all">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-3 rounded-full hover:bg-white/10 text-gray-400 hover:text-cyan-400 transition-all">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Buy {TICKER}</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Chart</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Etherscan</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Whitepaper</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Community</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Telegram</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Discord</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Medium</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 mt-8">
          <div className="text-center text-xs text-gray-500 space-y-2">
            <p>
              DISCLAIMER: {TOKEN_NAME} ({TICKER}) is a meme coin with no intrinsic value or expectation of financial return. 
              The coin is completely useless and for entertainment purposes only.
            </p>
            <p>© {new Date().getFullYear()} {TOKEN_NAME}. All rights reserved. To the moon.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;