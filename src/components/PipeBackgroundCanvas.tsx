import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PipeBackgroundProps {
  variant?: 'hero' | 'minimal' | 'section';
  className?: string;
  interactive?: boolean;
}

export const PipeBackgroundCanvas: React.FC<PipeBackgroundProps> = ({
  variant = 'hero',
  className = '',
  interactive = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return; // Graceful fallback to CSS background
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.z = 18;

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Group for pipes & valves
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // Materials
    // 1. Chrome metallic material for high-end pipe finish
    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xdce7f2),
      metalness: 0.94,
      roughness: 0.14,
    });

    // 2. Heavy-duty plumbing tool orange accent material
    const orangeToolMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xff6200),
      metalness: 0.45,
      roughness: 0.35,
    });

    // 3. Dark metallic brushed iron for industrial fittings
    const ironMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x334155),
      metalness: 0.85,
      roughness: 0.4,
    });

    // 4. Subtle flowing water particle stream
    const waterMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x38bdf8),
      transmission: 0.65,
      opacity: 0.85,
      transparent: true,
      roughness: 0.1,
      ior: 1.333,
    });

    // Build interconnected 3D plumbing pipe network
    const pipes: THREE.Mesh[] = [];

    // Main Horizontal Chrome Pipe
    const mainHorizGeo = new THREE.CylinderGeometry(0.55, 0.55, 24, 32);
    const mainHoriz = new THREE.Mesh(mainHorizGeo, chromeMaterial);
    mainHoriz.rotation.z = Math.PI / 2;
    mainHoriz.position.set(0, -3.5, 0);
    sceneGroup.add(mainHoriz);
    pipes.push(mainHoriz);

    // Flange Joints on Main Pipe
    [-6, 0, 6].forEach((xPos) => {
      const flangeGeo = new THREE.CylinderGeometry(0.82, 0.82, 0.4, 32);
      const flange = new THREE.Mesh(flangeGeo, ironMaterial);
      flange.rotation.z = Math.PI / 2;
      flange.position.set(xPos, -3.5, 0);
      sceneGroup.add(flange);
    });

    // Vertical Riser Pipe (Left)
    const riserLeftGeo = new THREE.CylinderGeometry(0.48, 0.48, 12, 32);
    const riserLeft = new THREE.Mesh(riserLeftGeo, chromeMaterial);
    riserLeft.position.set(-6, 2.5, 0);
    sceneGroup.add(riserLeft);
    pipes.push(riserLeft);

    // 90-Degree Elbow Joint (Torus quarter)
    const elbowGeo = new THREE.TorusGeometry(1.2, 0.48, 16, 32, Math.PI / 2);
    const elbow1 = new THREE.Mesh(elbowGeo, chromeMaterial);
    elbow1.position.set(-4.8, 8.5, 0);
    elbow1.rotation.z = Math.PI / 2;
    sceneGroup.add(elbow1);

    // Top Horizontal Header Pipe
    const topHeaderGeo = new THREE.CylinderGeometry(0.42, 0.42, 14, 32);
    const topHeader = new THREE.Mesh(topHeaderGeo, chromeMaterial);
    topHeader.rotation.z = Math.PI / 2;
    topHeader.position.set(2.2, 9.7, 0);
    sceneGroup.add(topHeader);
    pipes.push(topHeader);

    // Diagonal Bypass Pipe with Orange Pressure Gauge / Valve
    const diagGeo = new THREE.CylinderGeometry(0.38, 0.38, 8, 32);
    const diagPipe = new THREE.Mesh(diagGeo, chromeMaterial);
    diagPipe.position.set(4, 2.5, 0.5);
    diagPipe.rotation.z = -Math.PI / 4;
    sceneGroup.add(diagPipe);
    pipes.push(diagPipe);

    // Precision Industrial Valve Wheel (Interactive rotation)
    const valveWheelGroup = new THREE.Group();
    const wheelRimGeo = new THREE.TorusGeometry(1.1, 0.16, 16, 32);
    const wheelRim = new THREE.Mesh(wheelRimGeo, orangeToolMaterial);
    valveWheelGroup.add(wheelRim);

    const spokeGeo = new THREE.CylinderGeometry(0.08, 0.08, 2.1, 16);
    const spoke1 = new THREE.Mesh(spokeGeo, ironMaterial);
    const spoke2 = new THREE.Mesh(spokeGeo, ironMaterial);
    spoke2.rotation.z = Math.PI / 2;
    valveWheelGroup.add(spoke1);
    valveWheelGroup.add(spoke2);

    const stemGeo = new THREE.CylinderGeometry(0.22, 0.22, 1.2, 16);
    const stem = new THREE.Mesh(stemGeo, chromeMaterial);
    stem.rotation.x = Math.PI / 2;
    valveWheelGroup.add(stem);

    valveWheelGroup.position.set(6.8, -3.5, 1.2);
    valveWheelGroup.rotation.y = 0.3;
    sceneGroup.add(valveWheelGroup);

    // Flowing Water Droplets along the transparent inspection segment
    const dropletCount = 20;
    const droplets: THREE.Mesh[] = [];
    const dropGeo = new THREE.SphereGeometry(0.22, 16, 16);

    for (let i = 0; i < dropletCount; i++) {
      const drop = new THREE.Mesh(dropGeo, waterMaterial);
      drop.position.set(
        -6 + (Math.random() - 0.5) * 0.2,
        -3.5 + Math.random() * 12,
        0.5 + (Math.random() - 0.5) * 0.2
      );
      sceneGroup.add(drop);
      droplets.push(drop);
    }

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.2);
    scene.add(ambientLight);

    // Orange Rim Key Light (Brand tool orange glow)
    const orangePointLight = new THREE.PointLight(0xff6200, 3.5, 25);
    orangePointLight.position.set(6, -2, 6);
    scene.add(orangePointLight);

    // Cool Blue Fill Light (Clean water tone)
    const bluePointLight = new THREE.PointLight(0x38bdf8, 2.2, 30);
    bluePointLight.position.set(-8, 6, 8);
    scene.add(bluePointLight);

    // Directional Chrome Specular Glint Light
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(5, 10, 10);
    scene.add(dirLight);

    // Mouse parallax tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseRef.current.targetX = x * 0.6;
      mouseRef.current.targetY = y * 0.4;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Responsive Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation for mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      sceneGroup.rotation.y = mouseRef.current.x * 0.35 + Math.sin(elapsedTime * 0.2) * 0.05;
      sceneGroup.rotation.x = -mouseRef.current.y * 0.25;

      // Subtle continuous valve rotation
      valveWheelGroup.rotation.z += delta * 0.4;

      // Dynamic light movement
      orangePointLight.position.x = 6 + Math.sin(elapsedTime * 0.8) * 1.5;
      orangePointLight.position.y = -2 + Math.cos(elapsedTime * 0.6) * 1.2;

      // Flowing water droplets animation
      droplets.forEach((drop, index) => {
        drop.position.y += delta * (1.8 + (index % 3) * 0.4);
        if (drop.position.y > 8.5) {
          drop.position.y = -3.5;
        }
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [variant, interactive]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
