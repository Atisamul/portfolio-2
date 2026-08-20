import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FadeIn } from './FadeIn.tsx';
import { LiveProjectButton } from './LiveProjectButton.tsx';
import { ProjectItem } from '../types.ts';

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'vectora',
    number: '01',
    name: 'Vectora',
    category: 'Live Project',
    liveUrl: 'https://vectora-pi.vercel.app/',
    col1Image1: 'https://vectora-pi.vercel.app/assets/steel-white.jpg',
    col1Image2: 'https://vectora-pi.vercel.app/assets/classic-black.jpg',
    col2Image: 'https://portfolyo-atisam-theta.vercel.app/projects/vectora-watch.png',
  },
  {
    id: 'velocity-motors',
    number: '02',
    name: 'Velocity Motors',
    category: 'Featured Project',
    liveUrl: 'https://velocity-motors-iota.vercel.app/',
    col1Image1: 'https://velocity-motors-iota.vercel.app/images/image-10.png',
    col1Image2: 'https://velocity-motors-iota.vercel.app/images/image-1.png',
    col2Image: 'https://portfolyo-atisam-theta.vercel.app/projects/velocity-motors.png',
  },
  {
    id: 'atisam-portfolio-v2',
    number: '03',
    name: '2nd Portfolio',
    category: 'Portfolio V2',
    liveUrl: 'https://portfolyo-atisam-theta.vercel.app/',
    col1Image1: 'https://velocity-motors-iota.vercel.app/images/image-4.png',
    col1Image2: 'https://vectora-pi.vercel.app/assets/hero-steel-duo.jpg',
    col2Image: 'https://image.thum.io/get/width/1200/crop/800/https://portfolyo-atisam-theta.vercel.app/',
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] min-h-[640px] flex items-start justify-center sticky top-24 md:top-32 mb-12 sm:mb-16"
      style={{
        top: `calc(${96 + index * 28}px)`,
      }}
    >
      <motion.div
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden"
      >
        {/* Top Row: Number, Category, Project Name, Live Project Button */}
        <div className="w-full flex items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-white/10">
          <div className="flex items-center gap-3 sm:gap-6 flex-wrap">
            <span className="font-black text-2xl sm:text-4xl md:text-5xl text-[#D7E2EA] select-none">
              {project.number}
            </span>
            <span className="font-medium text-xs sm:text-sm md:text-base text-[#D7E2EA]/60 uppercase tracking-widest px-3 py-1 rounded-full border border-white/10">
              {project.category}
            </span>
            <h3 className="font-medium uppercase text-base sm:text-2xl md:text-3xl text-[#D7E2EA] tracking-wide">
              {project.name}
            </h3>
          </div>

          <div className="shrink-0">
            <LiveProjectButton href={project.liveUrl} />
          </div>
        </div>

        {/* Bottom Row: Two-Column Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 md:gap-6 pt-4 sm:pt-6 w-full items-stretch">
          {/* Left Column (40% width / 4 of 10 cols): 2 stacked images */}
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4 md:gap-6">
            <div className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#18181B] border border-white/5">
              <img
                src={project.col1Image1}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-[clamp(130px,16vw,230px)] transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#18181B] border border-white/5">
              <img
                src={project.col1Image2}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] h-[clamp(160px,22vw,340px)] transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column (60% width / 6 of 10 cols): 1 tall image */}
          <div className="md:col-span-6 w-full h-full min-h-[260px] sm:min-h-[340px] md:min-h-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] bg-[#18181B] border border-white/5">
            <img
              src={project.col2Image}
              alt={`${project.name} main showcase`}
              loading="lazy"
              className="w-full h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px] transition-transform duration-700 hover:scale-105 min-h-[260px] md:min-h-[420px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-4 sm:px-8 md:px-10 pt-20 sm:pt-28 md:pt-36 pb-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Heading: "Project" (singular) */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-24 md:mb-32">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
            Project
          </h2>
        </FadeIn>

        {/* 3 Sticky-Stacking Project Cards */}
        <div className="relative w-full flex flex-col items-center">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS_DATA.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
