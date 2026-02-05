'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';


import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from '@/components/CustomCursor';
import ThreeScene from '@/components/ThreeScene';
import InfoSection from '@/components/InfoSection';
import FeatureSection from '@/components/FeatureSection';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      // Hero intro timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      
      tl.to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.3
      })
      .to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
      }, '-=0.6')
      .to('.cta-button', {
        opacity: 1,
        y: 0,
        duration: 0.8,
      }, '-=0.5')
      .to('.scroll-indicator', {
        opacity: 1,
        duration: 0.8,
      }, '-=0.5');

      // Info section fade
      gsap.to('.info-content', {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: '.info-section',
          start: 'top center',
          end: 'top top',
          scrub: 1,
        }
      });

      // Feature cards stagger
      gsap.to('.feature-card', {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.feature-grid',
          start: 'top 80%',
        }
      });

      // Hide scroll indicator
      gsap.to('.scroll-indicator', {
        opacity: 0,
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'bottom bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    } else {
      // Reduced motion fallback
      gsap.to('.hero-title, .hero-subtitle, .cta-button, .scroll-indicator', {
        opacity: 1,
        duration: 0.5,
        stagger: 0.1
      });
      
      gsap.to('.info-content', { opacity: 1, duration: 0.5 });
      gsap.to('.feature-card', { opacity: 1, duration: 0.5, stagger: 0.1 });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <CustomCursor/>
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] z-[9999] noise-overlay" />
      <ThreeScene />
      
      <div className="relative z-10">
        <Hero />
        <InfoSection />
        <FeatureSection/>
      </div>
    </>
  );
}