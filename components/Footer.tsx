
import React from 'react';
import { Shield, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0f1d] border-t border-white/5 pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-24">
          <div className="max-w-xs">
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-2 bg-orange-600 rounded-lg shadow-lg shadow-orange-900/40">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-white uppercase">PHOENIX</span>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed mb-10 text-sm">
              Global infrastructure masters. Redefining plumbing reliability through technical excellence and architectural precision.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="p-3 bg-white/5 hover:bg-orange-600 rounded-lg transition-all text-slate-500 hover:text-white border border-white/5">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[9px] font-bold text-white uppercase tracking-[0.3em] mb-10">Expertise Hub</h4>
            <ul className="space-y-4">
              {['Industrial Grids', 'Luxury Estates', 'Smart Solutions', 'Risk Mitigation', 'Emergency Ops'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-orange-500 font-bold text-sm transition-colors flex items-center group">
                    <span className="w-1.5 h-[1px] bg-slate-700 mr-4 group-hover:w-3 group-hover:bg-orange-500 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[9px] font-bold text-white uppercase tracking-[0.3em] mb-10">Governance</h4>
            <ul className="space-y-4">
              {['Quality Assurance', 'Safety Standards', 'Partner Portal', 'Careers', 'Media Kit'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-orange-500 font-bold text-sm transition-colors flex items-center group">
                    <span className="w-1.5 h-[1px] bg-slate-700 mr-4 group-hover:w-3 group-hover:bg-orange-500 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] gap-8">
          <p className="flex items-center">
            © 2025 Phoenix Rising. Engineered for Excellence <Heart className="w-3 h-3 mx-2 text-orange-600" />
          </p>
          <div className="flex space-x-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">Client Terms</a>
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
