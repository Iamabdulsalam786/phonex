import React from 'react';
import { ArrowRight, Award } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0f172a]">
      {/* Cinematic Industrial Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=95&w=2800"
          alt="High-End Industrial Mechanical Room"
          className="w-full h-full object-cover brightness-[0.35] scale-105 animate-slow-zoom"
        />
        {/* Deep navy and orange atmospheric glows */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/80 via-transparent to-[#0f172a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/20 to-transparent" />

        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-8 backdrop-blur-md animate-fade-in-up">
            <Award className="w-4 h-4" />
            <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Master Industrial Standards</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tighter animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Infrastructure <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300">
              Redefined.
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 max-w-2xl mb-12 leading-relaxed font-medium animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Phoenix Rising delivers elite plumbing engineering for luxury estates and large-scale industrial complexes. Ensuring zero-failure performance for high-stakes environments.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
            <a
              href="#contact"
              className="group relative flex items-center justify-center px-8 py-4 font-bold text-white bg-orange-600 rounded-xl hover:bg-orange-500 transition-all duration-300 shadow-xl active:scale-95"
            >
              <span className="flex items-center text-[10px] uppercase tracking-[0.2em]">
                Emergency Dispatch
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="#portfolio"
              className="flex items-center justify-center px-8 py-4 font-bold text-white border border-white/20 rounded-xl hover:bg-white/5 transition-all text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm"
            >
              Our Projects
            </a>
          </div>

          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 pt-12 border-t border-white/10 w-full lg:w-max animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            {[
              { label: "Uptime", val: "100%" },
              { label: "Response", val: "20m Avg" },
              { label: "Techs", val: "Elite Level" },
              { label: "Track Record", val: "2k+ Projects" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <span className="text-orange-500 text-[8px] font-bold uppercase tracking-[0.3em] mb-2">{stat.label}</span>
                <span className="text-white text-2xl font-black tracking-tight">{stat.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.2); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 40s ease-out infinite alternate;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </section>
  );
};