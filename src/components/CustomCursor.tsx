'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * CustomCursor Component
 * Creates a smooth-following custom cursor that replaces the default cursor
 * Features: smooth easing animation, click scaling effect, mobile/accessibility detection
 */
export default function CustomCursor() {
  // DOM reference to the cursor element for direct style manipulation
  const cursorRef = useRef<HTMLDivElement>(null);
  // Track if device is mobile to disable custom cursor
  const [isMobile, setIsMobile] = useState(false);
  // Track cursor active state for scaling effect on click
  const [isActive, setIsActive] = useState(false);

  /**
   * Main effect hook - Sets up cursor tracking and animation
   * Handles mobile detection, accessibility preferences, and mouse events
   */
  useEffect(() => {
    // Disable custom cursor on mobile devices for better UX
    if (window.innerWidth <= 768) {
      setIsMobile(true);
      return;
    }

    // Respect user's reduced motion preference for accessibility
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Position tracking variables for smooth cursor movement
    let mouseX = 0; // Target X position (where mouse actually is)
    let mouseY = 0; // Target Y position (where mouse actually is) 
    let cursorX = 0; // Current cursor X position (animated)
    let cursorY = 0; // Current cursor Y position (animated)

    // Track mouse position for cursor following behavior
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    // Handle click states for visual feedback (scale effect)
    const handleMouseDown = () => setIsActive(true);
    const handleMouseUp = () => setIsActive(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    let animationId: number;
    
    /**
     * Animation loop for smooth cursor following
     * Uses easing (lerp) to create natural movement delay
     * 0.15 = easing factor (lower = more lag, higher = more direct)
     */
    function updateCursor() {
      // Linear interpolation for smooth easing effect
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      // Apply position to cursor element
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorX}px`;
        cursorRef.current.style.top = `${cursorY}px`;
      }
      
      // Continue animation loop
      animationId = requestAnimationFrame(updateCursor);
    }
    
    // Start the animation loop
    updateCursor();

    /**
     * Cleanup function - removes event listeners and stops animation
     * Prevents memory leaks when component unmounts
     */
    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Don't render cursor on mobile devices
  if (isMobile) return null;

  /**
   * Cursor element JSX
   * Styled as a circular border with mix-blend-difference for contrast
   * Scales up when active (clicked) for visual feedback
   */
  return (
    <div
      ref={cursorRef}
      className={`fixed w-5 h-5 border-2 border-accent rounded-full pointer-events-none z-[10000] mix-blend-difference transition-transform duration-150 ${
        isActive ? 'scale-150' : ''
      }`}
      style={{ transform: 'translate(-50%, -50%)' }}
    />
  );
}