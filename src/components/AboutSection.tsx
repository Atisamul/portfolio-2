import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { AnimatedText } from './AnimatedText.tsx';
import { ContactButton } from './ContactButton.tsx';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const bioText =
    "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden select-none"
    >
      {/* 1. Top-Left Decorative 3D Asset: Moon Icon */}
      <div className="absolute top-[4%] left-[2%] sm:left-[4%] z-0 pointer-events-none">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="Decorative Moon"
            className="w-[120px] sm:w-[160px] md:w-[200px] h-auto object-contain select-none opacity-40 mix-blend-screen"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 2. Bottom-Left Decorative 3D Asset: 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] z-0 pointer-events-none">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="Decorative 3D Object"
            className="w-[100px] sm:w-[130px] md:w-[160px] h-auto object-contain select-none opacity-30 mix-blend-screen"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 3. Top-Right Decorative 3D Asset: Lego Icon */}
      <div className="absolute top-[4%] right-[2%] sm:right-[4%] z-0 pointer-events-none">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="Decorative Lego"
            className="w-[120px] sm:w-[160px] md:w-[180px] h-auto object-contain select-none opacity-40 mix-blend-screen"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* 4. Bottom-Right Decorative 3D Asset: 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] z-0 pointer-events-none">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="Decorative 3D Shapes"
            className="w-[130px] sm:w-[160px] md:w-[190px] h-auto object-contain select-none opacity-30 mix-blend-screen"
            loading="lazy"
          />
        </FadeIn>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        {/* Spacing between heading and text: gap-10 sm:gap-14 md:gap-16 */}
        <div className="mt-10 sm:mt-14 md:mt-16 w-full flex justify-center">
          <AnimatedText text={bioText} />
        </div>

        {/* Spacing between text block and button: gap-16 sm:gap-20 md:gap-24 */}
        <div className="mt-16 sm:mt-20 md:mt-24 flex justify-center">
          <FadeIn delay={0.4} y={20}>
            <ContactButton
              onClick={onContactClick}
              href={onContactClick ? undefined : '#contact'}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
