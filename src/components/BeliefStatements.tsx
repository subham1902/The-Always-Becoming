import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Terminal } from 'lucide-react';

export default function BeliefStatements() {
  return (
    <section className="py-32 md:py-48 bg-[#0E0D11]/40 border-y border-white/5 relative overflow-hidden">
      
      {/* Decorative architectural grid markers */}
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#8FA283]/20 to-transparent pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#8FA283]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Luminous Glass Plate Card Container */}
        <div className="glass-panel p-10 md:p-24 border border-white/5 shadow-2xl relative rounded-3xl overflow-hidden text-center space-y-16">
          
          {/* Intense neon active edge hairlines */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#51D0A1]/60 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8FA283]/40 to-transparent" />

          {/* Core watermark label */}
          <div className="flex flex-col items-center space-y-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-[#151419]"
            >
              <Compass className="text-[#8FA283] w-4 h-4 animate-spin-slow" />
            </motion.div>
            <span className="eyebrow block tracking-[0.3em] text-[#8FA283] text-[9px] font-bold">
              PLATFORM CONSTITUTION & COMPASS
            </span>
          </div>

          <div className="space-y-16 max-w-4xl mx-auto">
            
            {/* Statement I */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <p className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FAF8F4] tracking-tight leading-tight font-medium">
                “We build systems, <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FAF8F4] to-[#8FA283]">not shortcuts.</span>”
              </p>
              <p className="font-mono text-[9px] sm:text-[10px] text-[#A39E95] tracking-[0.2em] uppercase opacity-70">
                [ FOCUS: COMPOUND GAINS & DECADES-SCALE WORKSPACES ]
              </p>
            </motion.div>

            {/* Glowing structural separator */}
            <div className="relative flex items-center justify-center py-4">
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#8FA283]/40 to-transparent" />
              <span className="absolute w-1.5 h-1.5 rounded-full bg-[#51D0A1] shadow-[0_0_8px_#51D0A1]" />
            </div>

            {/* Statement II */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="space-y-4"
            >
              <p className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FAF8F4] tracking-tight leading-tight italic font-light">
                “We document the journey, <span className="not-italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#8FA283] to-[#FAF8F4]">not just the outcome.</span>”
              </p>
              <p className="font-mono text-[9px] sm:text-[10px] text-[#A39E95] tracking-[0.2em] uppercase opacity-70">
                [ DIAGNOSTIC: INTELLECTUAL TRANSPARENCY & SYSTEMS JOURNALING ]
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
