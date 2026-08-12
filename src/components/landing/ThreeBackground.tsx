import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";

interface ThreeBackgroundProps {
  className?: string;
  /** Hex color (e.g. "#1db954") used for the core, embers and bursts. */
  accentColor?: string;
}

export interface ThreeBackgroundHandle {
  /** Spawns a short-lived particle explosion, e.g. when a song is clicked. */
  burst: (color?: string) => void;
}

interface ActiveBurst {
  points: THREE.Points;
  material: THREE.PointsMaterial;
  geometry: THREE.BufferGeometry;
  velocities: Float32Array;
  startTime: number;
}

const BURST_DURATION = 1.1; // seconds
const BURST_PARTICLE_COUNT = 140;

/**
 * A dark, cinematic animated 3D backdrop: a slowly rotating wireframe
 * icosahedron core surrounded by a drifting field of glowing particles.
 * Exposes an imperative `burst()` so parent UI (e.g. clicking a song) can
 * trigger a one-off particle explosion without re-rendering the scene.
 */
const ThreeBackground = forwardRef<ThreeBackgroundHandle, ThreeBackgroundProps>(
  function ThreeBackground({ className = "", accentColor = "#1db954" }, ref) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const burstsRef = useRef<ActiveBurst[]>([]);
    const clockRef = useRef<THREE.Clock | null>(null);
    const coreRef = useRef<THREE.Mesh | null>(null);

    useImperativeHandle(ref, () => ({
      burst: (color) => {
        const scene = sceneRef.current;
        const clock = clockRef.current;
        if (!scene || !clock) return;

        const burstColor = new THREE.Color(color || accentColor);

        const positions = new Float32Array(BURST_PARTICLE_COUNT * 3);
        const velocities = new Float32Array(BURST_PARTICLE_COUNT * 3);

        for (let i = 0; i < BURST_PARTICLE_COUNT; i++) {
          positions[i * 3] = 0;
          positions[i * 3 + 1] = 0;
          positions[i * 3 + 2] = 0;

          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);
          const speed = 2.5 + Math.random() * 4;

          velocities[i * 3] = speed * Math.sin(phi) * Math.cos(theta);
          velocities[i * 3 + 1] = speed * Math.sin(phi) * Math.sin(theta);
          velocities[i * 3 + 2] = speed * Math.cos(phi);
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
          color: burstColor,
          size: 0.11,
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        burstsRef.current.push({
          points,
          material,
          geometry,
          velocities,
          startTime: clock.getElapsedTime(),
        });

        if (coreRef.current) {
          coreRef.current.scale.setScalar(1.18);
        }
      },
    }));

    useEffect(() => {
      const mount = mountRef.current;
      if (!mount) return;

      const scene = new THREE.Scene();
      sceneRef.current = scene;
      scene.fog = new THREE.FogExp2(0x000000, 0.06);

      const camera = new THREE.PerspectiveCamera(
        60,
        mount.clientWidth / mount.clientHeight,
        0.1,
        100
      );
      camera.position.set(0, 0, 9);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const accent = new THREE.Color(accentColor);

      const coreGeometry = new THREE.IcosahedronGeometry(2.4, 1);
      const coreMaterial = new THREE.MeshBasicMaterial({
        color: accent,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      coreRef.current = core;
      scene.add(core);

      const innerGlowGeometry = new THREE.IcosahedronGeometry(2.15, 1);
      const innerGlowMaterial = new THREE.MeshBasicMaterial({
        color: accent,
        transparent: true,
        opacity: 0.06,
      });
      const innerGlow = new THREE.Mesh(innerGlowGeometry, innerGlowMaterial);
      scene.add(innerGlow);

      const PARTICLE_COUNT = 900;
      const positions = new Float32Array(PARTICLE_COUNT * 3);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const radius = 4 + Math.random() * 14;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);

        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }

      const particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const particlesMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.035,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);

      const EMBER_COUNT = 60;
      const emberPositions = new Float32Array(EMBER_COUNT * 3);
      for (let i = 0; i < EMBER_COUNT; i++) {
        const radius = 3 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        emberPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        emberPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        emberPositions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const emberGeometry = new THREE.BufferGeometry();
      emberGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(emberPositions, 3)
      );
      const emberMaterial = new THREE.PointsMaterial({
        color: accent,
        size: 0.09,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const embers = new THREE.Points(emberGeometry, emberMaterial);
      scene.add(embers);

      let frameId = 0;
      const clock = new THREE.Clock();
      clockRef.current = clock;

      const animate = () => {
        const elapsed = clock.getElapsedTime();

        core.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08);
        innerGlow.scale.copy(core.scale);

        core.rotation.y = elapsed * 0.12;
        core.rotation.x = elapsed * 0.07;
        innerGlow.rotation.y = core.rotation.y;
        innerGlow.rotation.x = core.rotation.x;

        const pulse = 1 + Math.sin(elapsed * 0.8) * 0.03;
        core.scale.multiplyScalar(pulse);
        innerGlow.scale.multiplyScalar(pulse);

        particles.rotation.y = elapsed * 0.015;
        embers.rotation.y = -elapsed * 0.025;
        embers.rotation.x = elapsed * 0.01;

        const active = burstsRef.current;
        for (let i = active.length - 1; i >= 0; i--) {
          const b = active[i];
          const age = elapsed - b.startTime;

          if (age >= BURST_DURATION) {
            scene.remove(b.points);
            b.geometry.dispose();
            b.material.dispose();
            active.splice(i, 1);
            continue;
          }

          const posAttr = b.geometry.attributes.position as THREE.BufferAttribute;
          for (let p = 0; p < BURST_PARTICLE_COUNT; p++) {
            posAttr.array[p * 3] = b.velocities[p * 3] * age;
            posAttr.array[p * 3 + 1] =
              b.velocities[p * 3 + 1] * age - age * age * 1.2;
            posAttr.array[p * 3 + 2] = b.velocities[p * 3 + 2] * age;
          }
          posAttr.needsUpdate = true;

          b.material.opacity = 1 - age / BURST_DURATION;
        }

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };

      animate();

      const handleResize = () => {
        if (!mount) return;
        camera.aspect = mount.clientWidth / mount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener("resize", handleResize);

        burstsRef.current.forEach((b) => {
          scene.remove(b.points);
          b.geometry.dispose();
          b.material.dispose();
        });
        burstsRef.current = [];

        coreGeometry.dispose();
        coreMaterial.dispose();
        innerGlowGeometry.dispose();
        innerGlowMaterial.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        emberGeometry.dispose();
        emberMaterial.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [accentColor]);

    return (
      <div
        ref={mountRef}
        className={className}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      />
    );
  }
);

export default ThreeBackground;
