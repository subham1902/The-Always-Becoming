import React, { useEffect, useState } from 'react';
import { ContentItem } from '../types';
import { CONTENT_ITEMS } from '../data/content';
import { ArrowLeft, Share2, Check, ArrowRight, BookOpen, Clock, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface ArticleViewProps {
  article: ContentItem;
  onBack: () => void;
  onNavigateToArticle: (articleId: string) => void;
}

export default function ArticleView({ article, onBack, onNavigateToArticle }: ArticleViewProps) {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setScrollProgress(0);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  // Find related pieces within the same category (pillar or journal)
  const categoryArticles = CONTENT_ITEMS.filter((item) => item.type === article.type);
  const currentIndex = categoryArticles.findIndex((item) => item.id === article.id);
  const prevArticle = currentIndex > 0 ? categoryArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < categoryArticles.length - 1 ? categoryArticles[currentIndex + 1] : null;

  const handleShare = async () => {
    const shareData = {
      title: `${article.title} — The Always Becoming`,
      text: article.excerpt,
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Could not copy text: ', err);
      });
  };

  return (
    <div className="bg-transparent min-h-screen pt-32 pb-24 relative overflow-hidden">
      
      {/* Top Reading Progress Bar (Signature Interactive Element) */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#151419] z-50">
        <div 
          className="h-full bg-gradient-to-r from-[#8FA283] to-[#51D0A1] shadow-[0_0_8px_#51D0A1] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Decorative vertical blueprint line */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <article className="max-w-4xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
        
        {/* Back navigation action */}
        <div className="pl-4 md:pl-8">
          <button
            onClick={onBack}
            className="group inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.2em] text-[#8FA283] hover:text-[#FAF8F4] transition-colors duration-300 focus:outline-none cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1.5 transition-transform duration-300" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Master Opaque Obsidian Glass Plate to ensure ultimate text contrast and absolute legibility */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-8 md:p-14 border border-white/5 shadow-2xl relative rounded-3xl overflow-hidden space-y-10"
        >
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8FA283]/40 to-transparent" />

          {/* Header Block */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow text-[#8FA283] text-[9px] font-bold">{article.eyebrow}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              
              <div className="flex items-center space-x-1 font-mono text-[9px] text-[#A39E95] tracking-widest uppercase">
                <Clock size={11} className="text-[#8FA283]/70" />
                <span>{article.readingTime || '5 min read'}</span>
              </div>

              {article.date && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="font-mono text-[9px] text-[#A39E95] tracking-widest uppercase">
                    {article.date}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl text-[#FAF8F4] tracking-tight leading-tight">
              {article.title}
            </h1>

            {article.subtitle && (
              <p className="font-display italic text-lg sm:text-xl text-[#A39E95] leading-relaxed max-w-[55ch] font-light">
                {article.subtitle}
              </p>
            )}

            <div className="h-[1px] w-full bg-white/10" />
          </div>

          {/* Content Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Main article body */}
            <div className="lg:col-span-8 space-y-6 font-sans text-xs sm:text-sm md:text-base text-[#A39E95] leading-relaxed max-measure font-light">
              {article.content.map((paragraph, index) => {
                // Place a beautiful pull-quote halfway to create architectural visual rhythm
                if (index === 1) {
                  return (
                    <React.Fragment key={index}>
                      <p className="hover:text-[#FAF8F4] transition-colors duration-200">{paragraph}</p>
                      
                      <blockquote className="my-8 border-l-2 border-[#8FA283] pl-6 py-2 bg-white/3 relative rounded-r-xl">
                        {/* Quote mark indicator */}
                        <span className="absolute top-0 right-4 font-display text-6xl text-[#8FA283]/10 select-none">“</span>
                        <p className="font-display text-lg sm:text-xl text-[#FAF8F4] italic leading-relaxed">
                          “{article.excerpt}”
                        </p>
                      </blockquote>
                    </React.Fragment>
                  );
                }
                return <p key={index} className="hover:text-[#FAF8F4] transition-colors duration-200">{paragraph}</p>;
              })}
            </div>

            {/* Sidebar / Metadata column */}
            <div className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-8">
              <div className="space-y-4">
                <span className="font-mono text-[9px] text-[#8FA283] tracking-[0.2em] uppercase block font-bold">
                  METADATA FILE
                </span>
                <div className="space-y-3 font-mono text-[9px] text-[#A39E95] uppercase tracking-widest">
                  <div>
                    <span className="opacity-55 block mb-0.5">AUTHOR // ORIGIN:</span>
                    <span className="text-[#FAF8F4] font-semibold">Subham Panigrahi</span>
                  </div>
                  <div>
                    <span className="opacity-55 block mb-0.5">PLATFORM:</span>
                    <span className="text-[#FAF8F4] font-semibold">The Always Becoming</span>
                  </div>
                  <div>
                    <span className="opacity-55 block mb-0.5">FORMAT:</span>
                    <span className="text-[#FAF8F4] font-semibold">Digital Essay</span>
                  </div>
                  <div>
                    <span className="opacity-55 block mb-0.5">LICENSE:</span>
                    <span className="text-[#FAF8F4] font-semibold">Creative Commons BY-NC</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="font-sans text-[11px] text-[#A39E95] italic leading-relaxed font-light">
                  This writing is a living document, subject to revisions as systems evolve and first-principles are refined.
                </p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Category-Specific Continuous Reading */}
        {(prevArticle || nextArticle) && (
          <div className="pl-4 md:pl-8 pt-16 border-t border-white/10 space-y-6">
            <span className="eyebrow block">
              Continuous Reading — {article.type === 'pillar' ? 'Core Pillars' : 'The Journal'}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {prevArticle ? (
                <button
                  onClick={() => onNavigateToArticle(prevArticle.id)}
                  className="text-left group cursor-pointer glass-interactive p-6 flex flex-col justify-between transition-colors duration-300 focus:outline-none w-full shine-sweep-container rounded-2xl"
                >
                  <div className="shine-sweep-element" />
                  <span className="font-mono text-[9px] text-[#8FA283] group-hover:text-[#51D0A1] tracking-widest uppercase mb-2 block font-bold transition-colors">
                    ← Previous Piece
                  </span>
                  <h4 className="font-display text-lg text-[#FAF8F4] group-hover:text-[#8FA283] transition-colors duration-300">
                    {prevArticle.title}
                  </h4>
                </button>
              ) : (
                <div className="hidden md:block" />
              )}

              {nextArticle ? (
                <button
                  onClick={() => onNavigateToArticle(nextArticle.id)}
                  className="text-right group cursor-pointer glass-interactive p-6 flex flex-col justify-between items-end transition-colors duration-300 focus:outline-none w-full shine-sweep-container rounded-2xl"
                >
                  <div className="shine-sweep-element" />
                  <span className="font-mono text-[9px] text-[#8FA283] group-hover:text-[#51D0A1] tracking-widest uppercase mb-2 block font-bold transition-colors">
                    Next Piece →
                  </span>
                  <h4 className="font-display text-lg text-[#FAF8F4] group-hover:text-[#8FA283] transition-colors duration-300">
                    {nextArticle.title}
                  </h4>
                </button>
              ) : (
                <div className="hidden md:block" />
              )}
            </div>
          </div>
        )}

        {/* Footer Navigation bar */}
        <div className="pl-4 md:pl-8 pt-12 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-6">
            <button
              onClick={onBack}
              className="font-mono text-[10px] uppercase tracking-widest text-[#A39E95] hover:text-[#FAF8F4] transition-colors duration-300 focus:outline-none cursor-pointer"
            >
              ← Back to Index
            </button>
            
            <button
              onClick={handleShare}
              className="font-mono text-[10px] uppercase tracking-widest text-[#8FA283] hover:text-[#FAF8F4] transition-colors duration-300 focus:outline-none flex items-center space-x-1.5 cursor-pointer"
            >
              {copied ? <Check size={12} className="text-[#51D0A1]" /> : <Share2 size={12} />}
              <span>{copied ? 'Link Copied' : 'Share article'}</span>
            </button>
          </div>

          <span className="font-mono text-[9px] text-[#8FA283] tracking-widest uppercase">
            SYSTEMS OVER SHORTCUTS
          </span>
        </div>

      </article>
    </div>
  );
}
