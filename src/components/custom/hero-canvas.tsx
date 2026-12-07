'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/components/custom/reveal';

/**
 * Three.js "Vedic mandala" hero scene — a golden particle sphere with
 * counter-rotating orbit rings, drawn on a transparent canvas so it layers
 * behind the hero copy on the navy panel.
 *
 * - Loads three.js lazily (client only), disposes everything on unmount,
 *   including the unmount-before-load race.
 * - Pointer parallax is subtle; `prefers-reduced-motion` renders one static
 *   frame with no animation loop.
 */

const GOLD = '#d9b64a';
const CREAM = '#f2ecdb';

function fibonacciSphere(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

function orbitRing(count: number, radius: number, spread: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const jitter = (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = jitter * spread;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  return positions;
}

export function HeroCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let disposeScene: (() => void) | null = null;

    (async () => {
      const THREE = await import('three');
      const host = hostRef.current;
      if (disposed || !host || !host.isConnected) return;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
      camera.position.set(0, 0, 5.4);

      const group = new THREE.Group();
      scene.add(group);

      /* Particle sphere — the "cosmos of knowledge" */
      const sphereCount = 1100;
      const sphereGeo = new THREE.BufferGeometry();
      sphereGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(fibonacciSphere(sphereCount, 1.62), 3),
      );
      const sphereMat = new THREE.PointsMaterial({
        color: new THREE.Color(GOLD),
        size: 0.022,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const sphere = new THREE.Points(sphereGeo, sphereMat);
      group.add(sphere);

      /* Inner wireframe shell — faint structural scaffold */
      const shellGeo = new THREE.IcosahedronGeometry(1.45, 1);
      const shellMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(CREAM),
        wireframe: true,
        transparent: true,
        opacity: 0.07,
      });
      const shell = new THREE.Mesh(shellGeo, shellMat);
      group.add(shell);

      /* Counter-rotating mandala rings */
      const ringCount = 340;
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(orbitRing(ringCount, 2.35, 0.05), 3),
      );
      const ringMat = new THREE.PointsMaterial({
        color: new THREE.Color(GOLD),
        size: 0.017,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const ring = new THREE.Points(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.35;
      group.add(ring);

      const ring2Geo = ringGeo.clone();
      const ring2Mat = ringMat.clone();
      ring2Mat.opacity = 0.3;
      const ring2 = new THREE.Points(ring2Geo, ring2Mat);
      ring2.rotation.x = Math.PI / 1.75;
      ring2.rotation.y = Math.PI / 5;
      group.add(ring2);

      /* Position the composition right-of-centre so copy stays clear */
      const placeDesktop = () => {
        group.position.set(1.35, 0.05, 0);
        group.scale.setScalar(1.02);
      };
      const placeMobile = () => {
        group.position.set(0.9, 0.6, 0);
        group.scale.setScalar(0.7);
      };

      const size = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (w < 640) placeMobile();
        else placeDesktop();
      };
      size();

      const ro = new ResizeObserver(size);
      ro.observe(host);

      /* Pointer parallax */
      const target = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => {
        const rect = host.getBoundingClientRect();
        target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.3;
        target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.2;
      };
      const reduced = prefersReducedMotion();
      if (!reduced) {
        window.addEventListener('pointermove', onPointer, { passive: true });
      }

      const clock = new THREE.Clock();
      let frame = 0;
      const tick = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        sphere.rotation.y = t * 0.055;
        shell.rotation.y = -t * 0.03;
        shell.rotation.x = t * 0.012;
        ring.rotation.z = t * 0.1;
        ring2.rotation.z = -t * 0.07;
        camera.position.x += (target.x - camera.position.x) * 0.04;
        camera.position.y += (target.y - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
        if (!reduced) frame = requestAnimationFrame(tick);
      };
      tick();

      disposeScene = () => {
        if (frame) cancelAnimationFrame(frame);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointer);
        sphereGeo.dispose();
        shellGeo.dispose();
        ringGeo.dispose();
        ring2Geo.dispose();
        sphereMat.dispose();
        shellMat.dispose();
        ringMat.dispose();
        ring2Mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        const ext = renderer.getContext().getExtension('WEBGL_lose_context');
        ext?.loseContext();
      };
    })();

    return () => {
      disposed = true;
      disposeScene?.();
      disposeScene = null;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0"
      data-hero-canvas
    />
  );
}
