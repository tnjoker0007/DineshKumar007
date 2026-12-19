import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Jarvis3DCoreBg = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = window.innerWidth;
    const isMobile = width < 640;
    const isTablet = width >= 640 && width < 1024;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02050b, 0.045);

    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 11.5 : 9.4);

    // Master Reactor Group (positioned slightly right on desktop to frame hero + background)
    const reactorGroup = new THREE.Group();
    reactorGroup.position.set(isMobile ? 0 : 1.9, isMobile ? 0.4 : 0.1, -0.5);
    scene.add(reactorGroup);

    const cyanColor = new THREE.Color(0x00f0ff);
    const blueColor = new THREE.Color(0xa855f7);
    const whiteColor = new THREE.Color(0xec4899);

    // 1. Central Procedural Energy Core (Shader + Inner Wireframe)
    const coreShaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: cyanColor },
        uColorB: { value: blueColor }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform float uTime;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec3 displaced = position + normal * (sin(position.y * 4.0 + uTime * 2.2) * 0.035);
          vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.2);
          float pulse = 0.65 + 0.35 * sin(uTime * 2.4);
          vec3 col = mix(uColorB, uColorA, fresnel) * (0.45 + fresnel * 1.45) * pulse;
          gl_FragColor = vec4(col, 0.25 + fresnel * 0.68);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const coreSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 3), coreShaderMat);
    reactorGroup.add(coreSphere);

    const coreCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.42, 1),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.44
      })
    );
    reactorGroup.add(coreCage);

    // 2. Radial Arc-Reactor Mechanical Coil Segments (12 blades)
    const coilGroup = new THREE.Group();
    const coilGeo = new THREE.BoxGeometry(0.14, 0.46, 0.14);
    const coilMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72
    });
    const coilCount = isMobile ? 8 : 12;
    for (let i = 0; i < coilCount; i++) {
      const angle = (i / coilCount) * Math.PI * 2;
      const blade = new THREE.Mesh(coilGeo, coilMat);
      blade.position.set(Math.cos(angle) * 1.78, Math.sin(angle) * 1.78, 0);
      blade.rotation.z = angle + Math.PI / 2;
      coilGroup.add(blade);
    }
    reactorGroup.add(coilGroup);

    // 3. Rotating Mechanical & Energy Rings
    const ringSpecs = [
      { radius: 2.18, tube: 0.025, color: 0x00f0ff, opacity: 0.75, rx: 0.2, ry: 0.1, speedX: 0.002, speedY: 0.005, speedZ: 0.008 },
      { radius: 2.68, tube: 0.018, color: 0x3b82f6, opacity: 0.65, rx: 1.05, ry: 0.35, speedX: -0.004, speedY: 0.006, speedZ: -0.004 },
      { radius: 3.18, tube: 0.014, color: 0xa855f7, opacity: 0.55, rx: 0.65, ry: -0.8, speedX: 0.003, speedY: -0.004, speedZ: 0.005 },
      { radius: 3.72, tube: 0.022, color: 0xec4899, opacity: 0.52, rx: -0.5, ry: 0.6, speedX: -0.002, speedY: 0.003, speedZ: -0.006 }
    ];

    const rings = [];
    const activeRingCount = isMobile ? 2 : isTablet ? 3 : 4;
    for (let i = 0; i < activeRingCount; i++) {
      const spec = ringSpecs[i];
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 12, isMobile ? 48 : 96),
        new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity
        })
      );
      torus.rotation.set(spec.rx, spec.ry, 0);
      reactorGroup.add(torus);
      rings.push({ mesh: torus, spec });
    }

    // Segmented Mechanical Arc Brackets
    const arcGroup = new THREE.Group();
    const arcSegments = isMobile ? 4 : 6;
    for (let i = 0; i < arcSegments; i++) {
      const seg = new THREE.Mesh(
        new THREE.RingGeometry(2.82, 2.94, 24, 1, (i * Math.PI * 2) / arcSegments, Math.PI / 6),
        new THREE.MeshBasicMaterial({
          color: 0x00ffa3,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.52
        })
      );
      arcGroup.add(seg);
    }
    reactorGroup.add(arcGroup);

    // 4. Outer 3D Wireframe Geometric Cage
    const outerGeo = new THREE.Mesh(
      new THREE.OctahedronGeometry(4.35, 1),
      new THREE.MeshBasicMaterial({
        color: 0x2563eb,
        wireframe: true,
        transparent: true,
        opacity: 0.18
      })
    );
    reactorGroup.add(outerGeo);

    // 5. Floating Holographic Particle Field
    const particleCount = isMobile ? 120 : isTablet ? 280 : 620;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 2.0;

      const mixCol = Math.random() > 0.78 ? whiteColor : Math.random() > 0.4 ? cyanColor : blueColor;
      colors[i * 3] = mixCol.r;
      colors[i * 3 + 1] = mixCol.g;
      colors[i * 3 + 2] = mixCol.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.075 : 0.058,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse & Scroll Interaction State
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let scrollRatio = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        coreShaderMat.uniforms.uTime.value = elapsed;

        currentMouseX += (targetMouseX - currentMouseX) * 0.045;
        currentMouseY += (targetMouseY - currentMouseY) * 0.045;

        coreSphere.rotation.y += 0.004;
        coreCage.rotation.y -= 0.005;
        coreCage.rotation.x += 0.003;

        coilGroup.rotation.z -= 0.007;
        arcGroup.rotation.z += 0.009;
        outerGeo.rotation.y += 0.0015;
        outerGeo.rotation.x -= 0.001;

        rings.forEach(({ mesh, spec }) => {
          mesh.rotation.x += spec.speedX;
          mesh.rotation.y += spec.speedY;
          mesh.rotation.z += spec.speedZ;
        });

        particles.rotation.y = elapsed * 0.028 + currentMouseX * 0.14;
        particles.rotation.x = currentMouseY * 0.08 + scrollRatio * 0.4;

        // Smooth camera parallax + scroll depth
        camera.position.x = currentMouseX * 1.15;
        camera.position.y = currentMouseY * 0.85 - scrollRatio * 1.4;
        camera.position.z = (isMobile ? 11.5 : 9.4) - scrollRatio * 1.6;
        camera.lookAt(reactorGroup.position.x * 0.45, -scrollRatio * 0.5, 0);

        reactorGroup.rotation.y = currentMouseX * 0.25 + scrollRatio * 1.4;
        reactorGroup.rotation.x = -currentMouseY * 0.18;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="jarvis-3d-core-bg"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
};

