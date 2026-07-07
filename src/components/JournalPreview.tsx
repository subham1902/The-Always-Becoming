import React from 'react';
import { motion } from 'motion/react';
import { CONTENT_ITEMS } from '../data/content';
import { ContentItem } from '../types';
import { ArrowRight, Calendar } from 'lucide-react';

interface JournalPreviewProps {
  onSelectArticle: (articleId: string) => void;
}

export default function JournalPreview({ onSelectArticle }: JournalPreviewProps) {
  const journalEntries = CONTENT_ITEMS.filter((item) => item.type === 'journal').slice(0, 3);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15
      }
    }
  };

  return (
    <section id="journal" className="py-32 bg-transparent relative overflow-hidden">
      
      {/* Dynamic blurred neon particle behind the section */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#9D75F0]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-[#8FA283]/3 blur-[100px] rounded-full pointer-events-none" />

      {/* Vertical timeline coordinate guide line */}
      <div className="absolute top-0 bottom-0 left-6 md:left-12 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="border-b border-white/10 pb-8 mb-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 relative pl-4 md:pl-10">
          <div className="space-y-4">
            <span className="eyebrow block">THE JOURNAL</span>
            <h2 className="font-display text-4xl md:text-5xl text-[#FAF8F4] tracking-tight leading-none">
              Dated Momentum Log
            </h2>
          </div>
          <span className="font-mono text-[9px] text-[#8FA283] tracking-widest uppercase text-shadow">
            DEPTH OVER NOISE // ARCHIVE_V2
          </span>
        </div>

        {/* List of Entries using custom Interactive Glass boxes arranged as an asymmetrical chronology */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-10 pl-4 md:pl-10 relative"
        >
          {journalEntries.map((entry, index) => (
            <motion.article
              key={entry.id}
              variants={itemVariants}
              onClick={() => onSelectArticle(entry.id)}
              className="group cursor-pointer glass-interactive p-8 md:p-12 block relative focus:outline-none shine-sweep-container rounded-2xl"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectArticle(entry.id);
                }
              }}
            >
              {/* Shine reflection effect */}
              <div className="shine-sweep-element" />

              {/* Vertical neon indicator line on the left, which lights up green/sage on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#8FA283]/20 to-transparent group-hover:from-[#51D0A1] group-hover:to-[#8FA283] transition-all duration-500" />

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-start relative z-10">
                
                {/* Date / Metadata Column */}
                <div className="md:col-span-1 space-y-2">
                  <div className="flex items-center space-x-2 text-[#8FA283] group-hover:text-[#51D0A1] transition-colors duration-300">
                    <Calendar size={13} className="opacity-80" />
                    <span className="font-mono text-[10px] md:text-xs font-semibold tracking-widest uppercase block">
                      {entry.eyebrow}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-[#A39E95] uppercase tracking-wider block opacity-50">
                    {entry.readingTime}
                  </span>
                </div>

                {/* Content Column */}
                <div className="md:col-span-3 space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#FAF8F4] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#FAF8F4] group-hover:to-[#8FA283] leading-snug tracking-tight transition-all duration-300">
                    {entry.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#A39E95] group-hover:text-[#FAF8F4]/80 transition-colors duration-300 leading-relaxed max-w-[65ch] font-light">
                    {entry.excerpt}
                  </p>
                  
                  {/* Read action */}
                  <div className="pt-2 flex items-center space-x-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#FAF8F4] group-hover:text-[#51D0A1] transition-colors duration-300 font-bold">
                      Analyze Log File
                    </span>
                    <ArrowRight size={12} className="text-[#A39E95] group-hover:text-[#51D0A1] group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                </div>

              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
