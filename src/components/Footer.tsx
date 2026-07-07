import React from 'react';
import { ViewType } from '../types';
import { Mail, ArrowRight, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (view: ViewType, elementId?: string) => void;
  openContact: () => void;
}

export default function Footer({ onNavigate, openContact }: FooterProps) {
  return (
    <footer className="bg-transparent border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative vector blueprint line */}
      <div className="absolute top-0 left-6 md:left-12 bottom-0 w-[1px] bg-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 relative z-10 pl-10 md:pl-16">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-sans text-[11px] md:text-xs tracking-[0.3em] uppercase font-bold text-[#FAF8F4] block">
              THE ALWAYS BECOMING
            </span>
            <p className="font-display text-base text-[#A39E95] leading-relaxed max-w-[32ch] italic">
              “Building a Life Worth Leading.”
            </p>
          </div>

          {/* Directory Column */}
          <div className="md:col-span-3 space-y-4">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#8FA283] uppercase block font-bold">
              DIRECTORY // CHANNELS
            </span>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', view: 'home' as ViewType },
                { name: 'Pillars', view: 'home' as ViewType, elementId: 'pillars' },
                { name: 'About Biography', view: 'about' as ViewType },
                { name: 'The Journal', view: 'journal' as ViewType }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.view, link.elementId)}
                    className="font-sans text-xs text-[#A39E95] hover:text-[#FAF8F4] group flex items-center space-x-1.5 transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{link.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-[#8FA283]">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column with premium action block */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#8FA283] uppercase block font-bold">
              INQUIRIES // CONNECT
            </span>
            <div className="space-y-3">
              <a
                href="mailto:subham@gojeta.com"
                className="font-mono text-xs text-[#A39E95] hover:text-[#FAF8F4] flex items-center space-x-2 transition-colors focus:outline-none"
              >
                <Mail size={12} className="text-[#8FA283]" />
                <span className="border-b border-white/10 pb-0.5">subham@gojeta.com</span>
              </a>
              <p className="font-sans text-[11px] text-[#A39E95]/60 leading-relaxed max-w-[30ch]">
                Direct line for writing partnerships, lecture panels, or executive systems advisory.
              </p>
            </div>
            
            <div className="pt-2">
              <button
                onClick={openContact}
                className="font-mono text-[10px] tracking-widest uppercase text-[#FAF8F4] hover:text-[#51D0A1] flex items-center space-x-1.5 transition-colors focus:outline-none cursor-pointer"
              >
                <span>SEND DIRECT INQUIRY</span>
                <ArrowRight size={10} className="text-[#8FA283]" />
              </button>
            </div>
          </div>

        </div>

        {/* Lower footer boundary */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          {/* Left copyright */}
          <div className="space-y-1">
            <p className="font-sans text-[11px] text-[#A39E95]/50">
              © 2026 The Always Becoming. All rights reserved.
            </p>
            <p className="font-sans text-[9px] text-[#A39E95]/40 font-mono tracking-wide">
              DESIGNED BY SUBHAM PANIGRAHI // PLATFORM V2.0
            </p>
          </div>

          {/* Right legal and social links with neon indicator dot hovers */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 items-center">
            <div className="flex space-x-5">
              {[
                { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/subham-panigrahi-19032002/' },
                { name: 'GITHUB', url: 'https://github.com/subhampanigrahi1902' },
                { name: 'INSTAGRAM', url: 'https://www.instagram.com/thealways.becoming/' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] tracking-wider text-[#A39E95] hover:text-[#FAF8F4] transition-colors relative group"
                >
                  <span>{social.name}</span>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#51D0A1] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              ))}
            </div>
            
            <div className="h-4 w-[1px] bg-white/10 hidden lg:block" />
            
            <div className="flex space-x-4">
              <a
                href="#privacy"
                onClick={(e) => e.preventDefault()}
                className="font-sans text-[10px] text-[#A39E95]/60 hover:text-[#FAF8F4] transition-colors"
              >
                PRIVACY
              </a>
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="font-sans text-[10px] text-[#A39E95]/60 hover:text-[#FAF8F4] transition-colors"
              >
                TERMS
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
