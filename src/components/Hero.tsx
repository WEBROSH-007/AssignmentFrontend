/**
 * Hero Component
 * Main landing section with name, title, and call-to-action
 * Features: responsive text sizing, animated button, scroll indicator
 */
export default function Hero() {
  return (
    <section className="hero-section h-screen flex flex-col justify-center px-[8vw] md:px-[8vw] sm:px-[5vw] sm:justify-start sm:pt-[20vh] relative">
      {/* Main name title with responsive clamp sizing */}
      <h1 className="hero-title font-orbitron font-black text-[clamp(3rem,12vw,10rem)] leading-[0.9] tracking-[-0.02em] mb-8 opacity-0 translate-y-[50px]">
        ROSHAN
      </h1>
      
      {/* Subtitle with job title and description */}
      <p className="hero-subtitle text-[clamp(1rem,2.5vw,1.5rem)] text-white max-w-[600px] mb-12 opacity-0 translate-y-[30px]">
        Full Stack Developer • SDE-1 at Xpression
        Crafting exceptional web experiences with modern technologies.
      </p>
      
      {/* Call-to-action button with hover fill effect */}
      <a 
        href="#explore" 
        className="cta-button inline-block px-12 py-5 bg-transparent border-2 border-accent text-accent font-orbitron font-bold text-base tracking-[0.1em] uppercase relative overflow-hidden transition-all duration-300 opacity-0 translate-y-5 group w-fit"
      >
        <span className="relative z-10 group-hover:text-white transition-colors duration-300">
          View Work
        </span>
        {/* Background fill animation on hover */}
        <span className="absolute top-0 -left-full w-full h-full bg-accent transition-all duration-300 group-hover:left-0" />
      </a>
      
      {/* Scroll indicator with animated line */}
      <div className="scroll-indicator absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0">
        <span className="scroll-text text-xs tracking-[0.2em] uppercase text-white">
          Scroll
        </span>
        {/* Animated gradient line to indicate scrollable content */}
        <div className="scroll-line w-[1px] h-[50px] bg-gradient-to-b from-accent to-transparent animate-scroll-pulse" />
      </div>
    </section>
  );
}