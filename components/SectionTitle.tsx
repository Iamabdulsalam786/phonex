
import React from 'react';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ 
  subtitle, 
  title, 
  description, 
  align = 'center' 
}) => {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  
  return (
    <div className={`flex flex-col ${alignClass} max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}>
      <span className="text-orange-500 font-black uppercase tracking-[0.5em] text-[10px] mb-5">
        {subtitle}
      </span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8 tracking-tighter">
        {title}
      </h2>
      {description && (
        <p className="text-sm md:text-lg text-slate-400 font-medium leading-relaxed">
          {description}
        </p>
      )}
      <div className="mt-12 w-20 h-1 bg-gradient-to-r from-orange-600 to-transparent rounded-full" />
    </div>
  );
};
