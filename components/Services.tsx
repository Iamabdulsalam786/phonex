import React from 'react';
import { SERVICES } from '../constants';
import { SectionTitle } from './SectionTitle';
import { ArrowRight } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative bg-[#0f172a]">
      <div className="container mx-auto px-6">
        <SectionTitle 
          subtitle="Precision Engineering" 
          title="Master-Class Solutions" 
          description="We provide surgical accuracy for every project, from high-pressure industrial grids to luxury smart-home fixture systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group relative p-10 bg-[#1e293b]/50 border border-white/5 rounded-[2.5rem] hover:border-orange-500/30 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 backdrop-blur-sm"
            >
              <div className="mb-8 p-5 bg-[#0f172a] shadow-xl shadow-black/20 rounded-2xl w-fit group-hover:scale-110 group-hover:bg-orange-600 transition-all duration-500">
                <div className="group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed font-medium text-sm">
                {service.description}
              </p>
              
              <div className="mt-10 flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-orange-500 opacity-60 group-hover:opacity-100 transition-opacity">
                <span>View Full Specifications</span>
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};