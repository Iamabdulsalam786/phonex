
import React from 'react';
import { SectionTitle } from './SectionTitle';
// Add ChevronRight to the lucide-react imports
import { Phone, Mail, Send, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-[#0a0f1d] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/3">
            <SectionTitle
              subtitle="Connect"
              title="Initiate Project"
              description="Discuss your industrial-grade or luxury residential requirements with our master consultants."
              align="left"
            />

            <div className="mt-16 space-y-12">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white shadow-xl shadow-black/20 rounded-2xl text-orange-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Direct Hotline</p>
                  <a href="tel:1-800-PHOENIX" className="text-2xl font-black text-white hover:text-orange-500 transition-colors tracking-tighter">
                    (800) PHOENIX
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="p-4 bg-white shadow-xl shadow-black/20 rounded-2xl text-orange-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Corporate Office</p>
                  <a href="mailto:concierge@phoenixrp.com" className="text-2xl font-black text-white hover:text-orange-500 transition-colors tracking-tighter">
                    concierge@phoenixrp.com
                  </a>
                </div>
              </div>

              <div className="p-8 bg-[#1e293b] rounded-3xl border border-white/5 flex items-center space-x-4">
                <ShieldCheck className="w-10 h-10 text-orange-500" />
                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest leading-loose">
                  Nationwide Dispatch <br /> <span className="text-white">Under 30m Response</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-[#1e293b] border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
              {/* Aesthetic Background element */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-600/5 rounded-full blur-3xl" />

              <form className="relative z-10 space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Identity</label>
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all font-medium text-sm placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Contact Line</label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all font-medium text-sm placeholder:text-slate-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Inquiry Class</label>
                  <div className="relative">
                    <select className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all font-medium text-sm appearance-none cursor-pointer">
                      <option>Industrial Infrastructure</option>
                      <option>Luxury Estate Install</option>
                      <option>Emergency Recovery</option>
                      <option>General Consultancy</option>
                    </select>
                    <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none text-orange-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Specifications</label>
                  <textarea
                    rows={4}
                    placeholder="Provide a brief overview of the project scope..."
                    className="w-full bg-[#0f172a] border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-orange-500 transition-all font-medium text-sm resize-none placeholder:text-slate-600"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-5 rounded-xl transition-all flex items-center justify-center space-x-3 group shadow-xl active:scale-[0.98]">
                    <span className="uppercase tracking-[0.2em] text-xs">Transmit Dispatch Request</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
