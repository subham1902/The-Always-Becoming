import React from 'react';
import { motion } from 'motion/react';
import { CONTENT_ITEMS } from '../data/content';
import { ContentItem } from '../types';

interface PillarGridProps {
  onSelectArticle: (articleId: string) => void;
}

export default function PillarGrid({ onSelectArticle }: PillarGridProps) {
  const pillars = CONTENT_ITEMS.filter((item) => item.type === 'pillar');

  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 65, 
        damping: 15 
      }
    }
  };

  return (
    <section id="pillars" className="py-32 bg-transparent scroll-mt-20 relative overflow-hidden">
      
      {/* Decorative architectural background line */}
      <div className="absolute top-0 bottom-0 left-12 w-[1px] bg-white/5 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#8FA283]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#51D0A1]/3 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header with dynamic line reveal */}
        <div className="border-b border-white/10 pb-12 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8 relative">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow block"
            >
              STRUCTURE // METHODOLOGY
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FAF8F4] tracking-tight leading-none"
            >
              The Six Core Pillars
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-xs sm:text-sm md:text-base text-[#A39E95] max-w-[48ch] leading-relaxed font-light"
          >
            A high-fidelity mental operating system. Six integrated cognitive disciplines designed to empower intentional living, depth over distraction, and strategic clarity.
          </motion.p>
        </div>

        {/* Staggered Grid Reveal */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="pillar-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {pillars.map((pillar, index) => {
            return (
              <motion.div
                key={pillar.id}
                variants={itemVariants}
                onClick={() => onSelectArticle(pillar.id)}
                className="group cursor-pointer glass-interactive p-8 md:p-10 flex flex-col justify-between min-h-[380px] relative focus-within:outline focus-within:outline-2 focus-within:outline-[#8FA283] shine-sweep-container rounded-2xl"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onSelectArticle(pillar.id);
                  }
                }}
              >
                {/* Premium reflection shine sweep overlay */}
                <div className="shine-sweep-element" />

                {/* Top glowing neon accent corner strip */}
                <div className="absolute top-0 left-0 w-16 h-[2.5px] bg-gradient-to-r from-[#8FA283] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-[2.5px] h-16 bg-gradient-to-b from-[#8FA283] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content top */}
                <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow text-[#8FA283] text-[9px] group-hover:text-[#51D0A1] transition-colors duration-300">
                      {pillar.eyebrow}
                    </span>
                    <span className="font-mono text-[9px] text-[#A39E95] opacity-50">
                      {pillar.readingTime}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-2xl sm:text-3xl text-[#FAF8F4] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FAF8F4] group-hover:to-[#8FA283] leading-tight tracking-tight transition-all duration-300">
                    {pillar.title}
                  </h3>
                  
                  <p className="font-sans text-xs sm:text-sm text-[#A39E95] group-hover:text-[#FAF8F4]/95 transition-colors duration-300 leading-relaxed font-light">
                    {pillar.excerpt}
                  </p>
                </div>

                {/* Action bottom */}
                <div className="pt-8 border-t border-white/5 mt-8 flex items-center justify-between relative z-10">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-[#FAF8F4] group-hover:text-[#51D0A1] transition-colors duration-300">
                    Read the Framework
                  </span>
                  <span className="font-mono text-sm text-[#A39E95] group-hover:text-[#51D0A1] group-hover:translate-x-2 transition-all duration-300">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
