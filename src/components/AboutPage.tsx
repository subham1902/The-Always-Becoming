import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, AlertTriangle, ArrowRight, BookOpen, Compass, Award } from 'lucide-react';

interface AboutPageProps {
  onBackToHome: () => void;
}

export default function AboutPage({ onBackToHome }: AboutPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 relative overflow-hidden">
      
      {/* Absolute background visual glows */}
      <div className="absolute top-10 left-5 w-96 h-96 bg-[#8FA283]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-5 w-96 h-96 bg-[#9D75F0]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-20 relative z-10">
        
        {/* Decorative architectural coordinate grid lines */}
        <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

        {/* Back navigation */}
        <div className="pl-4 md:pl-10">
          <button
            onClick={onBackToHome}
            className="group inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.2em] text-[#8FA283] hover:text-[#FAF8F4] transition-colors duration-300 focus:outline-none cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform duration-300" />
            <span>Return Home</span>
          </button>
        </div>

        {/* Restated Hero Headline wrapped in a subtle glassy title plate */}
        <div className="pl-4 md:pl-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow block">THE MANIFESTO</span>
          </motion.div>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#FAF8F4] tracking-tight leading-none">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="block"
            >
              Building a Life
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FAF8F4] to-[#8FA283] font-light italic"
            >
              Worth Leading.
            </motion.span>
          </h1>
          <div className="h-[1.5px] w-full bg-gradient-to-r from-white/10 via-[#8FA283]/30 to-transparent" />
        </div>

        {/* Core Principles styled as beautiful side-by-side premium glass cards */}
        <div className="pl-4 md:pl-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="glass-panel p-8 relative rounded-2xl border border-white/5 shadow-xl group hover:border-[#8FA283]/40 transition-all duration-300"
          >
            <div className="absolute top-0 left-0 w-12 h-[2.5px] bg-[#8FA283] opacity-60" />
            <span className="font-mono text-[9px] text-[#8FA283] uppercase tracking-widest block mb-4 font-bold">
              PRINCIPLE I // ENDURANCE
            </span>
            <p className="font-display text-xl sm:text-2xl italic text-[#FAF8F4] leading-snug">
              “Commit to foundations that last beyond seasons.”
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="glass-panel p-8 relative rounded-2xl border border-white/5 shadow-xl group hover:border-[#8FA283]/40 transition-all duration-300"
          >
            <div className="absolute top-0 left-0 w-12 h-[2.5px] bg-[#8FA283] opacity-60" />
            <span className="font-mono text-[9px] text-[#8FA283] uppercase tracking-widest block mb-4 font-bold">
              PRINCIPLE II // ESSENCE
            </span>
            <p className="font-display text-xl sm:text-2xl italic text-[#FAF8F4] leading-snug">
              “Choose clarity over fame, and depth over noise.”
            </p>
          </motion.div>

        </div>

        {/* Biography Block - Structured as WHY before WHAT before HOW inside elegant interactive cards */}
        <div className="pl-4 md:pl-10 space-y-10">
          <span className="eyebrow block border-b border-white/10 pb-4">
            Biography & Thesis
          </span>

          <div className="space-y-6">
            {[
              {
                id: 'I',
                title: 'THE WHY (The Impetus)',
                desc: 'The modern digital ecology is engineered for distraction, optimizing for outrage and shallow loops of dopamine. We are drowning in recipes and starving for wisdom; we are inundated with hacks while our systems decay. I began this work because I believe there is an urgent necessity for spaces of quiet, structured reflection—digital sanctuaries where ideas can compound rather than evaporate.'
              },
              {
                id: 'II',
                title: 'THE WHAT (The Core Focus)',
                desc: 'The Always Becoming is a decades-scale laboratory designed to catalogue foundational truths about systemic consistency, practical decision-making, creative isolation, and organizational leadership. It does not exist to sell solutions or build an audience. It exists as a clean, structured repository of rigorous frameworks designed to help builders move past standard motivation and establish robust processes that run automatically.'
              },
              {
                id: 'III',
                title: 'THE HOW (The Methodology)',
                desc: 'We execute this by writing, designing, and testing mental operating models in our own workspaces first, then documenting the results without filter. Every piece of content is structured using first-principles analysis. We publish only when there is something meaningful to say, adhering to an unyielding standard of typographical restraint, clean syntax, and objective reasoning.'
              }
            ].map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className="glass-interactive p-8 md:p-10 rounded-2xl border border-white/5 shadow-xl relative shine-sweep-container"
              >
                <div className="shine-sweep-element" />
                <div className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#8FA283]/30 group-hover:bg-[#51D0A1] transition-all duration-300" />
                <div className="space-y-3">
                  <h3 className="font-mono text-[9px] md:text-xs text-[#8FA283] font-bold tracking-widest uppercase">
                    {section.id}. {section.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-[#A39E95] leading-relaxed group-hover:text-[#FAF8F4] transition-colors duration-300 font-light">
                    {section.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Platform Constitution: IS / IS NOT inside a beautifully integrated, high-contrast double card set */}
        <div className="pl-4 md:pl-10 space-y-8">
          <span className="eyebrow block border-b border-white/10 pb-4">
            The Constitution
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* IS LIST */}
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 rounded-2xl border border-white/5 relative"
            >
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#8FA283] to-transparent" />
              <div className="space-y-4">
                <div className="flex items-center space-x-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#51D0A1] inline-block animate-pulse shadow-[0_0_8px_#51D0A1]" />
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#FAF8F4] font-bold">
                    The Platform Is
                  </h4>
                </div>
                <ul className="space-y-3 pt-4 border-t border-white/5">
                  {[
                    'A knowledge platform for lifelong learning',
                    'A digital library for deep thought',
                    'A continuous learning ecosystem',
                    'A slow, deliberate publishing framework',
                    'An actionable philosophy for work and living',
                    'A documentation-first personal laboratory',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-xs text-[#A39E95]">
                      <span className="font-mono text-[10px] text-[#8FA283] mt-0.5 font-bold">
                        [{String(idx + 1).padStart(2, '0')}]
                      </span>
                      <span className="font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* IS NOT LIST */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 rounded-2xl border border-white/5 relative"
            >
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-red-500/40 to-transparent" />
              <div className="space-y-4">
                <div className="flex items-center space-x-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/50 inline-block shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#FAF8F4] font-bold">
                    The Platform Is Not
                  </h4>
                </div>
                <ul className="space-y-3 pt-4 border-t border-white/5">
                  {[
                    'An influencer brand or lifestyle feed',
                    'A generic "life-hacks" productivity page',
                    'An AI-generated text directory',
                    'A generic motivational landing page',
                    'A SaaS subscription or software tool',
                    'A website built for course-selling',
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-xs text-[#A39E95] opacity-80">
                      <span className="font-mono text-[10px] text-red-500/50 mt-0.5 font-bold">
                        [✖]
                      </span>
                      <span className="font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="pl-4 md:pl-10 pt-12 text-center">
          <button
            onClick={onBackToHome}
            className="clay-button px-12 py-5 flex items-center space-x-3 mx-auto cursor-pointer"
          >
            <span>Enter the Library</span>
            <span className="font-mono text-xs">→</span>
          </button>
        </div>

      </div>
    </div>
  );
}
