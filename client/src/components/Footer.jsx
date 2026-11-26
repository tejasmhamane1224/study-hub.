import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-black/40 backdrop-blur-md py-6 px-6 md:px-10 mt-12 transition-colors">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-white font-semibold tracking-wider">STUDY HUB</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">Cognitive Study Suite</span>
        </div>

        <div className="flex items-center gap-6">
          <Link 
            to="/legal" 
            className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Shield size={13} className="text-cyan-400" />
            <span>Terms & Privacy Policy</span>
          </Link>
          <span className="text-slate-700">•</span>
          <span className="text-slate-400">
            Powered by Google Gemini
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
