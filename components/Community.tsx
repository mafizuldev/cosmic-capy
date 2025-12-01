import React from 'react';
import { Twitter, MessageCircle, Globe } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Community: React.FC = () => {
  return (
    <div className="py-16 bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">Join the Capy Herd</h3>
                <p className="text-gray-400">Don't miss the latest updates, memes, and community events.</p>
            </div>
            
            <div className="flex gap-4">
                <a href={SOCIAL_LINKS.twitter} className="flex items-center gap-2 px-6 py-3 bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 text-[#1DA1F2] rounded-full font-bold transition-all border border-[#1DA1F2]/20 hover:scale-105">
                    <Twitter className="h-5 w-5" />
                    <span>Twitter</span>
                </a>
                <a href={SOCIAL_LINKS.telegram} className="flex items-center gap-2 px-6 py-3 bg-[#229ED9]/10 hover:bg-[#229ED9]/20 text-[#229ED9] rounded-full font-bold transition-all border border-[#229ED9]/20 hover:scale-105">
                    <MessageCircle className="h-5 w-5" />
                    <span>Telegram</span>
                </a>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Community;