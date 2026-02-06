
export default function InfoSection() {
  return (
    //Target section for scroll navigation from hero CTA */}
    <section className="info-section min-h-screen py-[10vh] px-[8vw] md:px-[8vw] sm:px-[5vw] flex items-center relative" id="explore">
      <div className="info-content max-w-[800px] opacity-0">
        {/* Section identifier with comment-style formatting */}
        <div className="info-label text-sm text-accent tracking-[0.2em] uppercase mb-8 font-bold">
          // About Me
        </div>
        
        {/* Main heading with responsive font sizing */}
        <h2 className="info-title font-orbitron text-[clamp(2rem,6vw,4rem)] font-bold mb-8 leading-[1.2]">
          Roshan Kumar Singh
        </h2>
        
        {/* Professional description with achievements and current role */}
        <p className="info-text text-[clamp(1rem,2vw,1.25rem)] leading-[1.8] text-white mb-6">
          Full Stack Developer with expertise in React.js, Next.js, and Node.js. 
          Currently working as SDE-1 at Xpression, where I've optimized website 
          performance by 35% and developed scalable e-commerce solutions. 
          Passionate about creating efficient, user-focused web applications.
        </p>
        
      
      </div>
    </section>
  );
}