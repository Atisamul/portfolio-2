import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { ContactButton } from './ContactButton.tsx';
import { Github, ExternalLink, Mail } from 'lucide-react';

interface FooterSectionProps {
  onContactClick?: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onContactClick }) => {
  return (
    <footer id="contact" className="relative w-full bg-[#0C0C0C] px-6 sm:px-10 py-16 sm:py-24 border-t border-white/5 select-none z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <FadeIn delay={0.1} y={20} className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="hero-heading font-black uppercase text-3xl sm:text-4xl tracking-tight">
            ATISAM-UL-HAQ
          </span>
          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 mt-1 font-light">
            3D Creator • Motion Designer • Web Developer
          </p>
          <div className="flex items-center gap-4 mt-3">
            <a
              href="mailto:arham502772@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/70 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B600A8]" />
              <span>arham502772@gmail.com</span>
            </a>
            <a
              href="https://github.com/Atisamul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#D7E2EA]/70 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://portfolyo-atisam-theta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#BBCCD7] hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#B600A8]" />
              <span>2nd Portfolio</span>
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={20} className="flex items-center gap-6 sm:gap-10 text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/70">
          <a href="#hero" className="hover:text-white transition-colors">
            Top
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-white transition-colors">
            Services
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
        </FadeIn>

        <FadeIn delay={0.3} y={20}>
          <ContactButton
            onClick={onContactClick}
            href={onContactClick ? undefined : 'mailto:arham502772@gmail.com'}
          />
        </FadeIn>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#D7E2EA]/40 gap-4">
        <span>© {new Date().getFullYear()} ATISAM-UL-HAQ. All rights reserved.</span>
        <div className="flex items-center gap-4">
          <a href="https://vectora-pi.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline">Vectora</a>
          <span>•</span>
          <a href="https://velocity-motors-iota.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline">Velocity Motors</a>
          <span>•</span>
          <a href="https://portfolyo-atisam-theta.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline">Portfolio V2</a>
        </div>
      </div>
    </footer>
  );
};
