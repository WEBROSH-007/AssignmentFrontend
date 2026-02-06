// Static data array containing skills and expertise information
// Each feature has a number, title, and description for display
const features = [
  {
    number: '01',
    title: 'Frontend Expertise',
    description: 'React.js, Next.js, and modern JavaScript frameworks with responsive design using Tailwind CSS.'
  },
  {
    number: '02',
    title: 'Full Stack Development',
    description: 'Complete web solutions with Node.js backend, MySQL database, and seamless API integrations.'
  },
  {
    number: '03',
    title: 'Performance Optimization',
    description: 'Reduced load times by 35% through image optimization, code splitting, and efficient state management.'
  }
];

/**
 * FeatureSection Component
 * Displays skills and expertise in a grid layout with hover effects
 * Features: numbered cards, animated borders, responsive design
 */
export default function FeatureSection() {
  return (
    <section className="feature-section min-h-screen py-[10vh] px-[8vw] md:px-[8vw] sm:px-[5vw]">
      <div className="info-label text-sm text-accent tracking-[0.2em] uppercase mb-8 font-bold">
        // Skills & Expertise
      </div>
      
      {/* Responsive grid that auto-adjusts columns based on content width */}
      <div className="feature-grid grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] md:grid-cols-1 gap-12 md:gap-8 mt-20">
        {/* Map through features array to create individual skill cards */}
        {features.map((feature, index) => (
          <div 
            key={index}
            className="feature-card border border-white/10 p-12 md:p-8 relative opacity-0 translate-y-[50px] group"
          >
            <span className="absolute top-0 left-0 w-0 h-[2px] bg-accent transition-all duration-[600ms] group-hover:w-full" />
            
            <div className="feature-number font-orbitron text-5xl font-black text-accent/40 mb-4">
              {feature.number}
            </div>
            
            <h3 className="feature-title font-orbitron text-2xl font-bold mb-4">
              {feature.title}
            </h3>
            
            <p className="feature-desc text-white leading-[1.6]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}