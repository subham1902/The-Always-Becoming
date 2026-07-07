import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Compass } from 'lucide-react';

interface HeroProps {
  onEnterLibrary: () => void;
  onSelectArticle?: (articleId: string) => void;
}

export default function Hero({ onEnterLibrary, onSelectArticle }: HeroProps) {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  const pillarsInfo = [
    { id: 'systems-beat-motivation', label: 'BUILD', coord: 'SYS.01 // DECA', quote: 'Motivation is volatile; systems are physical architecture. Design for consistency.' },
    { id: 'models-shape-decisions', label: 'THINK', coord: 'COG.02 // LATT', quote: 'Boil challenges down to fundamental truths and build up solutions.' },
    { id: 'writing-thinking-tool', label: 'CREATE', coord: 'EXP.03 // TEXT', quote: 'Writing is not just communication; it is the process of discovery itself.' },
    { id: 'leadership-practice-not-title', label: 'LEAD', coord: 'OPS.04 // RESO', quote: 'Authority is an emergent property earned through responsibility and standards.' },
    { id: 'what-travel-actually-teaches', label: 'EXPLORE', coord: 'GEO.05 // VOYG', quote: 'True exploration is the systematic dismantling of our unconscious assumptions.' },
    { id: 'designing-life-no-escape', label: 'LIVE', coord: 'BIO.06 // STRU', quote: 'Focus on building a daily existence where you do not feel a chronic urge to flee.' }
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-24 bg-transparent select-none overflow-hidden pt-28 pb-16 lg:py-0">
      
      {/* Absolute background matrix pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(143, 162, 131, 0.3)" strokeWidth="0.5" />
              <circle cx="0" cy="0" r="1" fill="#8FA283" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Vertical coordinate alignment line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none z-10 flex flex-col justify-between items-center py-10">
        <div className="w-1.5 h-1.5 bg-[#8FA283] rounded-full animate-ping" />
        <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-[#8FA283]/30 to-[#8FA283]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl mx-auto items-center relative z-10 pl-4 md:pl-10">
        
        {/* Left Column: Highly Editorial, Layered Headline */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-4">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center space-x-2.5 bg-[#151419]/80 border border-white/10 px-3 py-1.5 rounded-full"
            >
              <span className="w-2 h-2 rounded-full bg-[#51D0A1] inline-block animate-pulse shadow-[0_0_8px_#51D0A1]" />
              <span className="font-mono text-[9px] tracking-[0.25em] text-[#8FA283] font-semibold uppercase">
                A DECADES-SCALE DIGITAL ESSAY SERIES
              </span>
            </motion.div>

            {/* Title with reveal effect */}
            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-[#FAF8F4] tracking-tight leading-[1.02]">
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="block"
              >
                Building a Life
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="block italic text-transparent bg-clip-text bg-gradient-to-r from-[#FAF8F4] via-[#A39E95] to-[#8FA283] font-light"
              >
                Worth Leading.
              </motion.span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-sans text-xs sm:text-sm md:text-base text-[#A39E95] leading-relaxed max-w-[55ch] font-light"
          >
            Welcome to <span className="text-[#FAF8F4] font-medium">The Always Becoming</span>—a permanent digital sanctuary and systems laboratory founded by Subham Panigrahi. We study robust decision-making frameworks, strategic pacing, and creative isolation. Designed for depth over noise.
          </motion.p>

          {/* Premium action drawer button and alignment metrics */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6 pt-4"
          >
            <button
              onClick={onEnterLibrary}
              className="relative px-10 py-5 flex items-center space-x-3 cursor-pointer group rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md hover:bg-white/[0.06] hover:border-[#51D0A1]/40 transition-all duration-300 shadow-[0_4px_24px_rgba(0,183,255,0.03)] hover:shadow-[0_8px_32px_rgba(81,208,161,0.12)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-[25deg] -translate-x-[150%] pointer-events-none group-hover:animate-[shineSweep_1.5s_cubic-bezier(0.16,1,0.3,1)_infinite]" />
              <span className="font-sans font-medium bg-gradient-to-r from-[#4ECBEB] via-[#51D0A1] to-[#9D75F0] bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform duration-300">
                Explore the Pillars
              </span>
              <span className="text-[#51D0A1] font-mono text-xs group-hover:translate-x-1.5 transition-transform duration-300">
                →
              </span>
            </button>

            <div className="flex items-center space-x-4 border-l border-white/10 pl-6 h-12">
              <div>
                <span className="font-mono text-[10px] text-[#8FA283] block leading-none font-bold">V2.0</span>
                <span className="font-sans text-[9px] text-[#A39E95] uppercase tracking-widest opacity-60">
                  PLATFORM CORE
                </span>
              </div>
              <div className="h-6 w-[1px] bg-white/10" />
              <div>
                <span className="font-mono text-[10px] text-[#51D0A1] block leading-none font-bold">ACTIVE</span>
                <span className="font-sans text-[9px] text-[#A39E95] uppercase tracking-widest opacity-60">
                  REAL-TIME SYNC
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Refined Compass Single-Circle Hub */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-12 lg:py-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="liquid-glass-anchor w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] flex items-center justify-center p-6"
          >
            {/* Single elegant node path ring */}
            <div className="absolute rounded-full border border-dashed border-[#51D0A1]/15 pointer-events-none" style={{ width: '230px', height: '230px' }} />

            {/* Refined Central glass core hub */}
            <div className="relative w-20 h-20 rounded-full bg-[#0E0D11]/40 border border-[#51D0A1]/30 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(81,208,161,0.1)] z-20 backdrop-blur-md">
              <Compass className="text-[#51D0A1] w-6 h-6 animate-pulse" />
              <span className="font-mono text-[7px] text-[#FAF8F4] tracking-widest mt-1 font-bold">PILOT</span>
            </div>

            {/* Interactive orbiting nodes */}
            {pillarsInfo.map((node, index) => {
              const angle = (index * 360) / pillarsInfo.length;
              const radius = 115; // px distance from center
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              const isCurrent = activeNode === index;

              return (
                <div
                  key={index}
                  className="absolute z-20"
                  style={{
                    transform: `translate(${x}px, ${y}px)`
                  }}
                  onMouseEnter={() => setActiveNode(index)}
                  onMouseLeave={() => setActiveNode(null)}
                >
                  <button
                    onClick={() => onSelectArticle && onSelectArticle(node.id)}
                    className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-all duration-300 focus:outline-none cursor-pointer ${
                      isCurrent
                        ? 'bg-[#51D0A1] border-[#51D0A1] shadow-[0_0_20px_#51D0A1] scale-110 text-[#0E0D11]'
                        : 'bg-[#0E0D11]/60 border-white/15 hover:border-[#51D0A1]/50 hover:shadow-[0_0_15px_rgba(81,208,161,0.2)] text-[#FAF8F4]/80 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[9px] sm:text-xs font-bold">
                      0{index + 1}
                    </span>

                    {/* Connected laser visual line back to center */}
                    <div
                      className={`absolute w-[115px] h-[1px] origin-left pointer-events-none transition-all duration-500`}
                      style={{
                        transform: `rotate(${angle + 180}deg)`,
                        left: '50%',
                        background: isCurrent
                          ? 'linear-gradient(90deg, #51D0A1 0%, transparent 80%)'
                          : 'linear-gradient(90deg, rgba(81,208,161,0.15) 0%, transparent 80%)',
                        opacity: isCurrent ? 0.8 : 0.2
                      }}
                    />
                  </button>

                  {/* Shifting miniature title tags around orbits */}
                  <span className={`absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[7px] sm:text-[8px] tracking-widest whitespace-nowrap transition-all duration-300 ${
                    isCurrent ? 'text-[#51D0A1] opacity-100 font-bold scale-105' : 'text-[#A39E95] opacity-50'
                  }`}>
                    {node.label}
                  </span>
                </div>
              );
            })}

            {/* Telemetry metadata overlay on center hover */}
            <AnimatePresence>
              {activeNode !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-2 inset-x-6 bg-[#0E0D11]/90 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] rounded-2xl z-30 text-left space-y-1.5"
                >
                  <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                    <span className="font-mono text-[8px] text-[#51D0A1] font-bold uppercase tracking-wider">
                      PILLAR 0{activeNode + 1} // {pillarsInfo[activeNode].label}
                    </span>
                    <span className="font-mono text-[7px] text-[#A39E95] opacity-60">
                      {pillarsInfo[activeNode].coord}
                    </span>
                  </div>
                  <p className="font-sans text-[10px] text-[#FAF8F4] leading-relaxed">
                    {pillarsInfo[activeNode].quote}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>

      {/* Decorative floating micro-indicator */}
      <div className="absolute bottom-8 right-12 hidden md:flex flex-col items-end opacity-40 text-right">
        <span className="font-mono text-[8px] tracking-[0.2em] text-[#A39E95] uppercase mb-0.5">
          STABILITY PROTOCOL
        </span>
        <span className="font-mono text-[7px] text-[#8FA283] uppercase tracking-widest">
          ONLINE // DECA_SCALE
        </span>
      </div>

      {/* Interactive scroll link indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center opacity-40 group hover:opacity-80 transition-opacity duration-300 pointer-events-none">
        <span className="font-mono text-[7px] tracking-[0.25em] text-[#A39E95] uppercase mb-0.5">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={12} className="text-[#8FA283]" />
        </motion.div>
      </div>
    </section>
  );
}
