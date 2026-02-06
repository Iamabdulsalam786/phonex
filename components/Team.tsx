import React from 'react';
import { TEAM } from '../constants';
import { SectionTitle } from './SectionTitle';
import { Linkedin, Mail, BadgeCheck, Phone } from 'lucide-react';

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-32 bg-[#0f172a]">
      <div className="container mx-auto px-6">
        <SectionTitle 
          subtitle="The Vanguard" 
          title="Masters of Flow" 
          description="Meet our elite team of licensed master plumbers and engineering specialists who define our industry-leading standards."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-24">
          {TEAM.map((member) => (
            <div 
              key={member.id} 
              className="group relative h-[500px] rounded-[2.5rem] overflow-hidden bg-[#1e293b] border border-white/5 transition-all duration-700 hover:border-orange-500/40 hover:-translate-y-2 shadow-2xl"
            >
              {/* Filling Picture - Full Card Background */}
              <img 
                src={member.image} 
                alt={member.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent transition-opacity duration-500 group-hover:from-orange-950/90" />
              
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-orange-500 text-[10px] font-black uppercase tracking-[0.3em]">
                    {member.role}
                  </p>
                  {member.isCEO && (
                    <div className="bg-orange-600/20 p-1.5 rounded-full border border-orange-500/30">
                      <BadgeCheck className="w-4 h-4 text-orange-400" />
                    </div>
                  )}
                </div>
                
                <h4 className="text-3xl font-black text-white tracking-tighter mb-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-[50ms]">
                  {member.name}
                </h4>
                
                <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-[100ms]">
                  <a href="#" className="p-3 bg-white/10 hover:bg-orange-600 rounded-xl transition-all text-white backdrop-blur-md border border-white/10">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-3 bg-white/10 hover:bg-orange-600 rounded-xl transition-all text-white backdrop-blur-md border border-white/10">
                    <Mail className="w-4 h-4" />
                  </a>
                  <a href="#" className="p-3 bg-white/10 hover:bg-orange-600 rounded-xl transition-all text-white backdrop-blur-md border border-white/10">
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};