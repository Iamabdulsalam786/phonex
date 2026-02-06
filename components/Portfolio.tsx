
import React from 'react';
import { PROJECTS } from '../constants';
import { SectionTitle } from './SectionTitle';
import { ArrowUpRight } from 'lucide-react';

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 bg-[#0f172a]/50">
      <div className="container mx-auto px-6">
        <SectionTitle
          subtitle="Technical Portfolio"
          title="Proven Mastery"
          description="A visual showcase of our zero-failure infrastructure projects and luxury aesthetic installations."
        />

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl bg-[#1e293b] border border-white/5 transition-all duration-500 hover:border-orange-500/40 shadow-2xl"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.7] group-hover:brightness-90"
                />

                {/* Visual overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                <div className="absolute inset-0 flex flex-col justify-end p-8 transform transition-all duration-500">
                  <div className="mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[8px] font-bold uppercase tracking-[0.2em] mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight leading-tight">{project.title}</h3>
                  </div>

                  <div className="flex items-center space-x-2 text-white/50 group-hover:text-white transition-colors duration-500 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em]">View Technical Specs</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
