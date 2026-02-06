'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three'; // 3D graphics library
import gsap from 'gsap'; // Animation library
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // Scroll-based animations

// Register GSAP plugin for scroll-triggered animations
gsap.registerPlugin(ScrollTrigger);

/**
 * ThreeScene Component
 * Creates an interactive 3D scene with geometries and scroll-based animations
 * Features: responsive 3D graphics, mouse tracking, scroll effects, accessibility support
 */
export default function ThreeScene() {
  // DOM container reference for Three.js canvas
  const containerRef = useRef<HTMLDivElement>(null);
  // Scene objects reference for external animation control
  const sceneRef = useRef<{
    camera: THREE.PerspectiveCamera;
    icosahedron: THREE.Mesh;
    icoMat: THREE.MeshStandardMaterial;
  } | null>(null);

  /**
   * Main effect hook - Sets up the entire 3D scene and animations
   * Handles scene creation, object setup, lighting, and interaction
   */
  useEffect(() => {
    if (!containerRef.current) return;

    // Respect accessibility preferences for motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Create the 3D scene container
    const scene = new THREE.Scene();
    // Create camera with perspective view and responsive aspect ratio
    const camera = new THREE.PerspectiveCamera(
      50, // Field of view
      window.innerWidth / window.innerHeight, // Aspect ratio
      0.1, // Near clipping plane
      1000 // Far clipping plane
    );
    camera.position.z = 5; // Position camera back from origin

    // Create WebGL renderer with transparency and anti-aliasing
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, // Smooth edges
      alpha: true // Transparent background
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimize for high-DPI displays
    containerRef.current.appendChild(renderer.domElement);

    // Create main central geometry - Icosahedron (20-sided polyhedron)
    const icoGeo = new THREE.IcosahedronGeometry(1, 0);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x00ffcc, // Cyan color
      metalness: 0.8, // Metallic appearance
      roughness: 0.2, // Smooth surface
      wireframe: false,
      emissive: 0x00ffcc, // Glow effect
      emissiveIntensity: 0.2
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    scene.add(icosahedron);

    // Create outer wireframe geometry - Octahedron (8-sided)
    const octGeo = new THREE.OctahedronGeometry(1.5, 0);
    const octMat = new THREE.MeshBasicMaterial({
      color: 0x00ffcc,
      wireframe: true, // Show only edges
      transparent: true,
      opacity: 0.3 // Semi-transparent
    });
    const octahedron = new THREE.Mesh(octGeo, octMat);
    scene.add(octahedron);

    // Create orbiting small cubes for dynamic movement
    const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, // White cubes
      metalness: 0.5,
      roughness: 0.5
    });

    const orbitRadius = 2.5; // Distance from center
    const cubeCount = 4; // Number of orbiting cubes
    const cubes: Array<{ mesh: THREE.Mesh; angle: number; speed: number }> = [];

    // Create and position cubes in circular orbit
    for (let i = 0; i < cubeCount; i++) {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      const angle = (i / cubeCount) * Math.PI * 2; // Evenly distribute around circle
      cube.position.x = Math.cos(angle) * orbitRadius;
      cube.position.z = Math.sin(angle) * orbitRadius;
      scene.add(cube);
      // Store cube with its orbital properties
      cubes.push({ mesh: cube, angle: angle, speed: 0.3 + i * 0.1 });
    }

    // Setup lighting for realistic material appearance
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); // General illumination
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ffcc, 1, 100); // Main cyan light
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff00ff, 0.5, 100); // Accent magenta light
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // Mouse interaction variables for camera movement
    let targetRotationX = 0; // Target camera X rotation based on mouse
    let targetRotationY = 0; // Target camera Y rotation based on mouse  
    let currentRotationX = 0; // Current smooth camera X position
    let currentRotationY = 0; // Current smooth camera Y position

    // Handle mouse movement for interactive camera control
    const handleMouseMove = (e: MouseEvent) => {
      // Convert mouse position to rotation values (-0.25 to 0.25)
      targetRotationY = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetRotationX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Store scene references for external control (scroll animations)
    sceneRef.current = { camera, icosahedron, icoMat };

    // Setup scroll-triggered animations (only if motion is allowed)
    if (!prefersReducedMotion) {
      // Zoom out camera when scrolling to info section
      gsap.to(camera.position, {
        z: 8, // Move camera further back
        scrollTrigger: {
          trigger: '.info-section',
          start: 'top bottom',
          end: 'top top',
          scrub: 1, // Smooth scroll-linked animation
        }
      });

      // Rotate main icosahedron during info section scroll
      gsap.to(icosahedron.rotation, {
        y: Math.PI * 2, // Full rotation
        scrollTrigger: {
          trigger: '.info-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });

      // Change icosahedron color during feature section scroll
      gsap.to(icoMat.color, {
        r: 1, // Red component
        g: 0, // Green component  
        b: 1, // Blue component (resulting in magenta)
        scrollTrigger: {
          trigger: '.feature-section',
          start: 'top center',
          end: 'bottom bottom',
          scrub: 2,
        }
      });
    }

    let animationId: number;
    
    /**
     * Main animation loop - Runs every frame for smooth movement
     * Handles object rotations, orbital movement, and camera tracking
     */
    function animate() {
      animationId = requestAnimationFrame(animate);

      // Only animate if user allows motion
      if (!prefersReducedMotion) {
        // Smooth camera movement based on mouse position
        currentRotationX += (targetRotationX - currentRotationX) * 0.05;
        currentRotationY += (targetRotationY - currentRotationY) * 0.05;

        // Continuous rotation of main geometry
        icosahedron.rotation.x += 0.005;
        icosahedron.rotation.y += 0.005;
        
        // Counter-rotation of outer wireframe for visual interest
        octahedron.rotation.x -= 0.003;
        octahedron.rotation.y -= 0.003;

        // Animate orbiting cubes around the center
        cubes.forEach((cubeObj) => {
          cubeObj.angle += cubeObj.speed * 0.01; // Update orbital position
          // Calculate new position on circular path
          cubeObj.mesh.position.x = Math.cos(cubeObj.angle) * orbitRadius;
          cubeObj.mesh.position.z = Math.sin(cubeObj.angle) * orbitRadius;
          // Add individual cube rotation for extra dynamics
          cubeObj.mesh.rotation.x += 0.01;
          cubeObj.mesh.rotation.y += 0.01;
        });

        // Apply mouse-based camera movement
        camera.position.x = currentRotationY * 2;
        camera.position.y = -currentRotationX * 2;
        camera.lookAt(scene.position); // Always look at center
      }

      // Render the scene
      renderer.render(scene, camera);
    }
    // Start the animation loop
    animate();

    // Handle window resize for responsive design
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    /**
     * Cleanup function - Essential for preventing memory leaks
     * Removes listeners, cancels animations, and disposes of 3D resources
     */
    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      // Remove renderer from DOM
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      // Dispose of all Three.js resources to free memory
      renderer.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
    };
  }, []);

  // Render fixed-position container for 3D canvas background
  return <div ref={containerRef} className="fixed top-0 left-0 w-full h-screen z-[1]" />;
}