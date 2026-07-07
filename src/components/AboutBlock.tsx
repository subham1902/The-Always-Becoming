import React from 'react';
import { motion } from 'motion/react';
import { Eye, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';

interface AboutBlockProps {
  onNavigateToAbout: () => void;
}

export default function AboutBlock({ onNavigateToAbout }: AboutBlockProps) {
  return (
    <section id="about-block" className="py-32 bg-transparent border-t border-white/5 relative overflow-hidden">
      
      {/* Absolute floating violet light sphere */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#9D75F0]/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#8FA283]/3 blur-[110px] rounded-full pointer-events-none" />

      {/* Grid blueprint alignment line */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pl-4 md:pl-10">
          
          {/* Portrait Photo Placeholder Side with Holographic blueprint elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-sm aspect-square bg-[#151419]/80 border border-white/10 relative overflow-hidden group select-none shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center p-8 rounded-2xl">
              
              {/* High-tech matrix background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(143,162,131,0.08)_0%,transparent_75%)]" />
              
              <div className="absolute inset-4 border border-white/5 opacity-40 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border border-[#8FA283]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <span className="font-display text-4xl text-[#FAF8F4] font-light tracking-widest opacity-60">
                    SP
                  </span>
                </div>
              </div>

              {/* Glowing active corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#8FA283]/60 group-hover:border-[#51D0A1] group-hover:shadow-[0_0_8px_#51D0A1] transition-all duration-300" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#8FA283]/60 group-hover:border-[#51D0A1] group-hover:shadow-[0_0_8px_#51D0A1] transition-all duration-300" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#8FA283]/60 group-hover:border-[#51D0A1] group-hover:shadow-[0_0_8px_#51D0A1] transition-all duration-300" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#8FA283]/60 group-hover:border-[#51D0A1] group-hover:shadow-[0_0_8px_#51D0A1] transition-all duration-300" />

              {/* Laser scanline glow */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#51D0A1] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Central holographic icon watermark */}
              <div className="flex flex-col items-center space-y-2 opacity-30 group-hover:opacity-80 transition-opacity duration-300">
                <UserCheck size={28} className="text-[#8FA283] group-hover:text-[#51D0A1] transition-colors" />
                <span className="font-mono text-[8px] tracking-[0.2em] text-[#FAF8F4]">SCAN CORE STATUS</span>
              </div>

              {/* Metadata label printed on the canvas */}
              <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                <span className="font-mono text-[9px] tracking-[0.2em] text-[#A39E95] uppercase">
                  SUBHAM PANIGRAHI
                </span>
                <span className="font-mono text-[9px] text-[#8FA283] group-hover:text-[#51D0A1] transition-colors duration-300">
                  SECURE // V2.0
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text/Bio Side wrapped in a claymorphic dark panel */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="clay-panel-dark p-8 md:p-12 border border-white/5 shadow-2xl space-y-6 relative rounded-2xl overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8FA283]/30 to-transparent" />
              
              <div className="space-y-3">
                <span className="eyebrow block text-[#8FA283]">THE FOUNDER</span>
                <h2 className="font-display text-3xl md:text-5xl text-[#FAF8F4] tracking-tight leading-tight">
                  Subham Panigrahi
                </h2>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#8FA283] opacity-80 font-bold">
                  Founder, The Always Becoming
                </p>
              </div>

              <p className="font-sans text-xs sm:text-sm text-[#A39E95] leading-relaxed max-w-[55ch] font-light">
                Subham Panigrahi is an engineer, systems designer, and writer focused on building clean digital infrastructure and documenting robust mental models for long-term growth. Having spent years advising high-growth organizations on strategic architecture, he founded The Always Becoming to serve as a permanent, quiet repository for first-principles thinking, operational leadership, and intentional living. His work focuses entirely on depth over noise and designing actionable systems that compound over decades.
              </p>

              <div className="pt-4">
                <button
                  onClick={onNavigateToAbout}
                  className="clay-button-glass px-8 py-4 space-x-3 group"
                >
                  <span className="bg-gradient-to-r from-[#4ECBEB] via-[#51D0A1] to-[#9D75F0] bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform duration-300">
                    Read Full Biography
                  </span>
                  <ArrowRight size={13} className="text-[#51D0A1] group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
