'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    camera: THREE.PerspectiveCamera;
    icosahedron: THREE.Mesh;
    icoMat: THREE.MeshStandardMaterial;
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

   
    const icoGeo = new THREE.IcosahedronGeometry(1, 0);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x00ffcc,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: false,
      emissive: 0x00ffcc,
      emissiveIntensity: 0.2
    });
    const icosahedron = new THREE.Mesh(icoGeo, icoMat);
    scene.add(icosahedron);

   
    const octGeo = new THREE.OctahedronGeometry(1.5, 0);
    const octMat = new THREE.MeshBasicMaterial({
      color: 0x00ffcc,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const octahedron = new THREE.Mesh(octGeo, octMat);
    scene.add(octahedron);

  
    const cubeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.5
    });

    const orbitRadius = 2.5;
    const cubeCount = 4;
    const cubes: Array<{ mesh: THREE.Mesh; angle: number; speed: number }> = [];

    for (let i = 0; i < cubeCount; i++) {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      const angle = (i / cubeCount) * Math.PI * 2;
      cube.position.x = Math.cos(angle) * orbitRadius;
      cube.position.z = Math.sin(angle) * orbitRadius;
      scene.add(cube);
      cubes.push({ mesh: cube, angle: angle, speed: 0.3 + i * 0.1 });
    }


    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ffcc, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff00ff, 0.5, 100);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    let targetRotationX = 0;
    let targetRotationY = 0;
    let currentRotationX = 0;
    let currentRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetRotationY = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetRotationX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };

    document.addEventListener('mousemove', handleMouseMove);

   
    sceneRef.current = { camera, icosahedron, icoMat };

  
    if (!prefersReducedMotion) {
 
      gsap.to(camera.position, {
        z: 8,
        scrollTrigger: {
          trigger: '.info-section',
          start: 'top bottom',
          end: 'top top',
          scrub: 1,
        }
      });

    
      gsap.to(icosahedron.rotation, {
        y: Math.PI * 2,
        scrollTrigger: {
          trigger: '.info-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });

    
      gsap.to(icoMat.color, {
        r: 1,
        g: 0,
        b: 1,
        scrollTrigger: {
          trigger: '.feature-section',
          start: 'top center',
          end: 'bottom bottom',
          scrub: 2,
        }
      });
    }


    let animationId: number;
    
    function animate() {
      animationId = requestAnimationFrame(animate);

      if (!prefersReducedMotion) {
      
        currentRotationX += (targetRotationX - currentRotationX) * 0.05;
        currentRotationY += (targetRotationY - currentRotationY) * 0.05;

    
        icosahedron.rotation.x += 0.005;
        icosahedron.rotation.y += 0.005;
        
        octahedron.rotation.x -= 0.003;
        octahedron.rotation.y -= 0.003;

    
        cubes.forEach((cubeObj) => {
          cubeObj.angle += cubeObj.speed * 0.01;
          cubeObj.mesh.position.x = Math.cos(cubeObj.angle) * orbitRadius;
          cubeObj.mesh.position.z = Math.sin(cubeObj.angle) * orbitRadius;
          cubeObj.mesh.rotation.x += 0.01;
          cubeObj.mesh.rotation.y += 0.01;
        });

       
        camera.position.x = currentRotationY * 2;
        camera.position.y = -currentRotationX * 2;
        camera.lookAt(scene.position);
      }

      renderer.render(scene, camera);
    }
    
    animate();

   
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

 
    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      renderer.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
    };
  }, []);

  return <div ref={containerRef} className="fixed top-0 left-0 w-full h-screen z-[1]" />;
}