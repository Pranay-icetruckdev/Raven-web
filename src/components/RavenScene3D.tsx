'use client';

import { useEffect, useRef, useState } from 'react';
import type * as ThreeTypes from 'three';
import { RavenCrestMark } from './RavenCrestMark';

interface RavenScene3DProps {
  className?: string;
}

export function RavenScene3D({ className = '' }: RavenScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    setIsMobileViewport(isMobile);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let disposed = false;
    let started = false;
    let cleanupFn: (() => void) | undefined;

    const initScene = async () => {
      if (disposed || started || !container) return;
      started = true;

      const THREE = await import('three');
      if (disposed || !container) return;

      let width = container.clientWidth || 520;
      let height = container.clientHeight || 440;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.1, 7.2);

      let renderer: ThreeTypes.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? 'low-power' : 'high-performance',
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(
        isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      );
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      container.appendChild(renderer.domElement);
      setWebglReady(true);

      const ambient = new THREE.AmbientLight(0x1f1f28, 1.4);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(4.5, 5, 6);
      scene.add(keyLight);

      const crimsonRim = new THREE.PointLight(0xff203b, 14, 16, 1.8);
      crimsonRim.position.set(-3.2, 2.1, 2.8);
      scene.add(crimsonRim);

      const crimsonUnder = new THREE.PointLight(0xb81d2c, 11, 14, 1.6);
      crimsonUnder.position.set(2.8, -2.5, 2.2);
      scene.add(crimsonUnder);

      const coolBackRim = new THREE.DirectionalLight(0x8c99b8, 1.1);
      coolBackRim.position.set(-4, -2, -5);
      scene.add(coolBackRim);

      const masterGroup = new THREE.Group();
      scene.add(masterGroup);

      const toLocal = (x: number, y: number): [number, number] => [
        (x - 32) * 0.078,
        (32 - y) * 0.078,
      ];

      const pts: Array<[number, number]> = [
        toLocal(12, 48),
        toLocal(28, 16),
        toLocal(44, 12),
        toLocal(54, 20),
        toLocal(40, 25),
        toLocal(44, 38),
        toLocal(28, 50),
      ];

      const crestShape = new THREE.Shape();
      crestShape.moveTo(pts[0]![0], pts[0]![1]);
      for (let i = 1; i < pts.length; i++) {
        crestShape.lineTo(pts[i]![0], pts[i]![1]);
      }
      crestShape.closePath();

      const extrudeGeometry = new THREE.ExtrudeGeometry(crestShape, {
        depth: 0.44,
        bevelEnabled: true,
        bevelThickness: 0.11,
        bevelSize: 0.09,
        bevelSegments: isMobile ? 2 : 3,
        curveSegments: isMobile ? 4 : 8,
      });
      extrudeGeometry.center();

      const obsidianMaterial = new THREE.MeshStandardMaterial({
        color: 0x14141a,
        metalness: 0.82,
        roughness: 0.24,
      });

      const crestMesh = new THREE.Mesh(extrudeGeometry, obsidianMaterial);
      masterGroup.add(crestMesh);

      const crestEdges = new THREE.EdgesGeometry(extrudeGeometry, 18);
      const crestLineMat = new THREE.LineBasicMaterial({
        color: 0xe6394c,
        transparent: true,
        opacity: 0.78,
      });
      const crestWire = new THREE.LineSegments(crestEdges, crestLineMat);
      crestWire.scale.setScalar(1.003);
      crestMesh.add(crestWire);

      const eyeX = (39 - 33) * 0.078;
      const eyeY = (31 - 19) * 0.078;
      const eyeGeo = new THREE.SphereGeometry(0.18, isMobile ? 14 : 24, isMobile ? 14 : 24);
      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0xff2e47,
        emissive: 0xd42a3a,
        emissiveIntensity: 3.2,
        roughness: 0.1,
        metalness: 0.2,
      });
      const eyeFront = new THREE.Mesh(eyeGeo, eyeMat);
      eyeFront.position.set(eyeX, eyeY, 0.34);
      crestMesh.add(eyeFront);

      const eyeBack = new THREE.Mesh(eyeGeo, eyeMat);
      eyeBack.position.set(eyeX, eyeY, -0.34);
      crestMesh.add(eyeBack);

      const eyeGlowLight = new THREE.PointLight(0xff2640, 4.5, 4);
      eyeGlowLight.position.set(eyeX, eyeY, 0.75);
      crestMesh.add(eyeGlowLight);

      const ringGroup = new THREE.Group();
      masterGroup.add(ringGroup);

      const ringSpecs = [
        { radius: 2.35, tube: 0.018, color: 0xd42a3a, opacity: 0.72, rx: 1.12, ry: 0.38 },
        { radius: 2.75, tube: 0.014, color: 0xf4f4f6, opacity: 0.26, rx: -0.75, ry: 0.92 },
        { radius: 3.15, tube: 0.012, color: 0xb81d2c, opacity: 0.48, rx: 0.42, ry: -1.15 },
      ];

      const rings: ThreeTypes.Mesh[] = [];
      const tubularSegs = isMobile ? 64 : 110;
      for (const spec of ringSpecs) {
        const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, tubularSegs);
        const mat = new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.set(spec.rx, spec.ry, 0);
        ringGroup.add(mesh);
        rings.push(mesh);
      }

      const icoGeo = new THREE.IcosahedronGeometry(3.45, 1);
      const icoEdges = new THREE.EdgesGeometry(icoGeo);
      const icoMat = new THREE.LineBasicMaterial({
        color: 0xb81d2c,
        transparent: true,
        opacity: 0.18,
      });
      const icoWire = new THREE.LineSegments(icoEdges, icoMat);
      masterGroup.add(icoWire);

      const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xff2e47,
        emissive: 0xb81d2c,
        emissiveIntensity: 1.6,
        metalness: 0.6,
        roughness: 0.2,
      });

      const satCount = isMobile ? 4 : 6;
      const satellites: Array<{
        mesh: ThreeTypes.Mesh;
        radius: number;
        speed: number;
        phase: number;
        tilt: number;
      }> = [];
      for (let i = 0; i < satCount; i++) {
        const mesh = new THREE.Mesh(nodeGeo, nodeMat);
        scene.add(mesh);
        satellites.push({
          mesh,
          radius: 2.4 + (i % 3) * 0.42,
          speed: 0.35 + i * 0.09,
          phase: (i * Math.PI) / 3,
          tilt: (i % 2 === 0 ? 1 : -1) * (0.35 + i * 0.12),
        });
      }

      const particleCount = isMobile ? 80 : 200;
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);
      const crimsonCol = new THREE.Color(0xe11d38);
      const ashCol = new THREE.Color(0x8f8f9e);

      for (let i = 0; i < particleCount; i++) {
        const r = 2.6 + Math.random() * 5.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi) - 1.0;

        const c = Math.random() > 0.42 ? crimsonCol : ashCol;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const particleMat = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      let targetX = 0;
      let targetY = 0;
      let isDragging = false;
      let prevPointerX = 0;
      let dragRotationY = 0;
      let isVisible = true;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = nx;
        targetY = ny;

        if (isDragging) {
          dragRotationY += (e.clientX - prevPointerX) * 0.012;
          prevPointerX = e.clientX;
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevPointerX = e.clientX;
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);

      const handleResize = () => {
        if (!container) return;
        width = container.clientWidth || 520;
        height = container.clientHeight || 440;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);

      let rafId = 0;
      const clock = new THREE.Clock();
      let lastFrameMs = 0;
      const minFrameDelta = isMobile ? 34 : 16;

      renderer.render(scene, camera);

      const animate = (nowMs: number) => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || document.hidden) return;
        if (nowMs - lastFrameMs < minFrameDelta) return;
        lastFrameMs = nowMs;

        const t = clock.getElapsedTime();

        if (!prefersReducedMotion) {
          crestMesh.position.y = Math.sin(t * 1.4) * 0.14;
          crestMesh.rotation.y = Math.sin(t * 0.55) * 0.34 + dragRotationY + targetX * 0.45;
          crestMesh.rotation.x = Math.cos(t * 0.45) * 0.12 - targetY * 0.25;

          const pulse = 2.6 + Math.sin(t * 3.1) * 1.1;
          eyeMat.emissiveIntensity = pulse;
          eyeGlowLight.intensity = 3.5 + Math.sin(t * 3.1) * 1.6;

          if (rings[0]) {
            rings[0].rotation.z = t * 0.38;
            rings[0].rotation.x = 1.12 + targetY * 0.18;
          }
          if (rings[1]) {
            rings[1].rotation.z = -t * 0.27;
            rings[1].rotation.y = 0.92 + targetX * 0.18;
          }
          if (rings[2]) {
            rings[2].rotation.z = t * 0.21;
          }

          icoWire.rotation.y = -t * 0.11 + targetX * 0.15;
          icoWire.rotation.x = t * 0.08 - targetY * 0.15;

          for (const sat of satellites) {
            const angle = t * sat.speed + sat.phase;
            sat.mesh.position.set(
              Math.cos(angle) * sat.radius,
              Math.sin(angle * 0.8) * sat.tilt + Math.sin(t + sat.phase) * 0.2,
              Math.sin(angle) * sat.radius * 0.55
            );
            sat.mesh.rotation.x = t * 1.4;
            sat.mesh.rotation.y = t * 1.1;
          }

          particles.rotation.y = t * 0.045 + targetX * 0.1;
          particles.rotation.x = -targetY * 0.08;
        }

        camera.position.x += (targetX * 0.38 - camera.position.x) * 0.05;
        camera.position.y += (-targetY * 0.28 + 0.1 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', onPointerUp);

        extrudeGeometry.dispose();
        obsidianMaterial.dispose();
        crestEdges.dispose();
        crestLineMat.dispose();
        eyeGeo.dispose();
        eyeMat.dispose();
        icoGeo.dispose();
        icoEdges.dispose();
        icoMat.dispose();
        nodeGeo.dispose();
        nodeMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        for (const r of rings) {
          r.geometry.dispose();
          (r.material as ThreeTypes.Material).dispose();
        }
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    let timer: number | undefined;
    const onFirstTap = () => {
      void initScene();
    };

    if (isMobile) {
      // On mobile, stay fast with GPU CSS 3D crest and load WebGL only on interaction
      container.addEventListener('pointerdown', onFirstTap, { once: true });
    } else {
      timer = window.setTimeout(() => {
        void initScene();
      }, 220);
    }

    return () => {
      disposed = true;
      if (timer !== undefined) window.clearTimeout(timer);
      container.removeEventListener('pointerdown', onFirstTap);
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
      aria-label="Interactive 3D Raven Obsidian Sculpture"
      title={
        isMobileViewport && !webglReady
          ? 'Tap to load interactive 3D WebGL sculpture'
          : 'Move pointer or drag to rotate 3D Raven sculpture'
      }
    >
      {!webglReady && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ perspective: '900px' }}
        >
          <div className="relative flex h-64 w-64 items-center justify-center animate-float-3d">
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-[#d42a3a]/50"
              style={{ transform: 'rotateX(64deg) rotateY(18deg)' }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full border border-white/20"
              style={{ transform: 'rotateX(-52deg) rotateY(28deg)' }}
            />
            <RavenCrestMark size={136} className="drop-shadow-[0_18px_32px_rgba(184,29,44,0.45)]" />
          </div>
        </div>
      )}
    </div>
  );
}
