import React from 'react';
import { Heart } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-primary/20 backdrop-blur-md pt-12 pb-8">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <div className="text-3xl font-bold font-['Outfit'] mb-6">
          <span className="text-white">Arooj</span><span className="text-cyanAccent">.</span>
        </div>
        
        <div className="flex gap-6 mb-8">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-cyanAccent transition-all border border-white/5">
            <FaGithub size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-electricBlue transition-all border border-white/5">
            <FaLinkedin size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-neonPurple transition-all border border-white/5">
            <FaTwitter size={20} />
          </a>
        </div>

        <p className="text-gray-500 text-sm flex items-center gap-2">
          Made with <Heart size={14} className="text-neonPurple" /> by Arooj Ahmad. © 2026.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
