import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function ThreeGlassCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene & Camera
    const scene = new THREE.Scene();
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 4.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting (Warm editorial studio lighting)
    const ambientLight = new THREE.AmbientLight(0xf7f5f0, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb96849, 2.5); // Terracotta rim light
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // Glass & Liquid Group
    const glassGroup = new THREE.Group();
    scene.add(glassGroup);

    // 1. Crystal Coupe Glassware Geometry (Procedural Lathe)
    const points = [];
    // Base
    points.push(new THREE.Vector2(0, 0));
    points.push(new THREE.Vector2(0.55, 0.02));
    points.push(new THREE.Vector2(0.52, 0.06));
    points.push(new THREE.Vector2(0.08, 0.06));
    // Stem
    points.push(new THREE.Vector2(0.06, 0.9));
    points.push(new THREE.Vector2(0.09, 1.0));
    // Bowl
    points.push(new THREE.Vector2(0.4, 1.15));
    points.push(new THREE.Vector2(0.85, 1.45));
    points.push(new THREE.Vector2(0.95, 1.8));
    points.push(new THREE.Vector2(0.92, 1.8));
    points.push(new THREE.Vector2(0.8, 1.45));
    points.push(new THREE.Vector2(0.35, 1.18));
    points.push(new THREE.Vector2(0.06, 1.05));
    points.push(new THREE.Vector2(0, 1.05));

    const glassGeo = new THREE.LatheGeometry(points, 48);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.94,
      opacity: 1,
      transparent: true,
      roughness: 0.06,
      ior: 1.52,
      thickness: 0.8,
      specularIntensity: 1.0,
      specularColor: 0xffffff,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.y = -0.9;
    glassGroup.add(glassMesh);

    // 2. Terracotta Amber Liquid Inside Bowl
    const liquidPoints = [];
    liquidPoints.push(new THREE.Vector2(0, 1.08));
    liquidPoints.push(new THREE.Vector2(0.32, 1.18));
    liquidPoints.push(new THREE.Vector2(0.76, 1.44));
    liquidPoints.push(new THREE.Vector2(0.86, 1.62));
    liquidPoints.push(new THREE.Vector2(0, 1.62));

    const liquidGeo = new THREE.LatheGeometry(liquidPoints, 48);
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xb96849, // Exact Terracotta Accent
      emissive: 0x4a2012,
      emissiveIntensity: 0.15,
      transmission: 0.65,
      opacity: 0.92,
      transparent: true,
      roughness: 0.12,
      ior: 1.34,
    });
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.y = -0.9;
    glassGroup.add(liquidMesh);

    // 3. Clear Hand-Carved Ice Diamond
    const iceGeo = new THREE.OctahedronGeometry(0.24, 0);
    const iceMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.92,
      roughness: 0.04,
      ior: 1.31,
      transparent: true,
      opacity: 0.88,
    });
    const iceMesh = new THREE.Mesh(iceGeo, iceMat);
    iceMesh.position.set(0.08, 0.65, 0.05);
    iceMesh.rotation.set(0.4, 0.5, 0.2);
    glassGroup.add(iceMesh);

    // Mouse Tracking for Smooth Interaction
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.45;
      targetY = y * 0.25;
    };

    container.addEventListener('pointermove', handlePointerMove);

    // Using THREE.Timer() as recommended in Three.js animation skill
    const timer = new THREE.Timer();
    let animationFrameId;

    const animate = () => {
      timer.update();
      const delta = timer.getDelta();
      const elapsed = timer.getElapsed();

      if (!prefersReducedMotion) {
        // Smooth mouse damping (Lerp)
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;

        // Gentle procedural rotation & oscillation
        glassGroup.rotation.y = elapsed * 0.35 + currentX;
        glassGroup.rotation.x = currentY + Math.sin(elapsed * 0.8) * 0.04;
        glassGroup.position.y = Math.sin(elapsed * 1.2) * 0.03;

        // Ice gentle bobbing
        iceMesh.rotation.y += delta * 0.5;
        iceMesh.position.y = 0.65 + Math.sin(elapsed * 2.0) * 0.02;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Clean Memory Disposal on Unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      glassGeo.dispose();
      glassMat.dispose();
      liquidGeo.dispose();
      liquidMat.dispose();
      iceGeo.dispose();
      iceMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="threejs-glass-container"
      role="img"
      aria-label="Interactive 3D Artisanal Cocktail Coupe Glassware"
    />
  );
}

export default ThreeGlassCanvas;
