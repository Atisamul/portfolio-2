import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { Magnet } from './Magnet.tsx';
import { ContactButton } from './ContactButton.tsx';
import { Github, ExternalLink } from 'lucide-react';

interface HeroSectionProps {
  onContactClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[640px] flex flex-col justify-between bg-[#0C0C0C] overflow-x-clip select-none"
    >
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} className="w-full z-30">
        <nav className="w-full flex items-center justify-between px-6 sm:px-10 md:px-12 pt-6 sm:pt-8 md:pt-10">
          <div className="flex items-center gap-3">
            <div className="text-base sm:text-lg md:text-xl font-black uppercase tracking-tight text-[#D7E2EA]">
              ATISAM-UL-HAQ — Portfolio
            </div>
            <a
              href="https://github.com/Atisamul"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-[#D7E2EA] transition-all"
              title="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://portfolyo-atisam-theta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B600A8]/20 hover:bg-[#B600A8]/30 border border-[#B600A8]/40 text-xs text-[#BBCCD7] transition-all"
              title="2nd Portfolio"
            >
              <ExternalLink className="w-3 h-3" />
              <span>2nd Portfolio</span>
            </a>
          </div>

          <div className="flex items-center gap-5 sm:gap-8 md:gap-10">
            <a
              href="#about"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:opacity-70 transition-opacity duration-200"
            >
              About
            </a>
            <a
              href="#services"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:opacity-70 transition-opacity duration-200"
            >
              Price
            </a>
            <a
              href="#projects"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:opacity-70 transition-opacity duration-200"
            >
              Projects
            </a>
            <a
              href="https://github.com/Atisamul"
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm hover:opacity-70 transition-opacity duration-200 inline-flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                if (onContactClick) {
                  e.preventDefault();
                  onContactClick();
                }
              }}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              Contact
            </a>
          </div>
        </nav>
      </FadeIn>

      {/* 2. Hero Heading */}
      <div className="w-full overflow-hidden z-0 px-4 sm:px-6 md:px-8">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center mt-6 sm:mt-4 md:-mt-5 text-[12vw] sm:text-[13vw] md:text-[14.5vw] lg:text-[15.5vw] pointer-events-none select-none">
            Hi, i&apos;m atisam
          </h1>
        </FadeIn>
      </div>

      {/* 3. Hero Portrait with Magnet Hover Effect */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[500px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30} className="w-full flex justify-center items-end">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full flex justify-center items-end"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
              alt="ATISAM-UL-HAQ - 3D Creator"
              className="w-full h-auto object-contain pointer-events-none select-none drop-shadow-2xl"
              draggable={false}
              loading="eager"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* 4. Bottom bar */}
      <div className="w-full flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <div className="max-w-[180px] sm:max-w-[240px] md:max-w-[300px]">
            <p className="text-[#D7E2EA] font-light uppercase tracking-widest leading-snug text-[clamp(0.75rem,1.3vw,1.1rem)]">
              a 3d creator driven by crafting striking and unforgettable projects
            </p>
            <div className="mt-4 sm:mt-5 hidden sm:flex flex-col gap-1">
              <span className="text-[0.65rem] uppercase opacity-40 tracking-widest font-mono">
                Latest Skillset
              </span>
              <div className="flex flex-wrap gap-2 text-[0.7rem] sm:text-[0.75rem] uppercase font-bold tracking-tight opacity-70">
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10">3D Modeling</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10">Rendering</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10">Motion Design</span>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton
            onClick={onContactClick}
            href={onContactClick ? undefined : '#contact'}
          />
        </FadeIn>
      </div>

      {/* Subtle bottom glowing line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] opacity-25 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-[#D7E2EA] to-transparent"></div>
      </div>
    </section>
  );
};
