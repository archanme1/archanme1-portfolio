"use client";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32 } from "@/lib/prng";
import { scrollState } from "@/hooks/useScrollY";
import type { WeatherKind } from "@/lib/weather";

// precipitation look per weather kind: share of streaks drawn, fall speed, streak length, opacity, sideways sway
const PRECIP: Partial<Record<WeatherKind, { n: number; v: number; len: number; a: number; sway: number }>> = {
  rain: { n: 320, v: 1, len: 0.42, a: 0.22, sway: 0 },
  thunder: { n: 320, v: 1.4, len: 0.5, a: 0.3, sway: 0 },
  drizzle: { n: 120, v: 0.6, len: 0.2, a: 0.16, sway: 0 },
  snow: { n: 200, v: 0.14, len: 0.035, a: 0.7, sway: 1 },
};

const BLADES = 13;
const RAIN = 320;
const DUST = 180;

function bladeGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0.3, -0.06);
  s.quadraticCurveTo(0.9, -0.12, 1.5, 0.3);
  s.lineTo(1.5, 0.42);
  s.quadraticCurveTo(0.9, 0.1, 0.3, 0.09);
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1 });
}

function circuitPlate() {
  const rnd = mulberry32(21);
  const seg: number[] = [];
  const P = (r: number, t: number): [number, number] => [Math.cos(t) * r, Math.sin(t) * r];
  const push = (a: [number, number], b: [number, number]) => seg.push(a[0], a[1], 0, b[0], b[1], 0);
  for (let i = 0; i < 56; i++) {
    let t = (i / 56) * Math.PI * 2;
    let r = 2.05 + rnd() * 0.1;
    let cur = P(r, t);
    for (let s = 0; s < 3; s++) {
      const nr = r + 0.12 + rnd() * 0.3;
      push(cur, P(nr, t));
      r = nr;
      const dt = (rnd() - 0.5) * 0.14;
      push(P(r, t), P(r, t + dt));
      t += dt;
      cur = P(r, t);
    }
  }
  return new Float32Array(seg);
}

const RAIN_BASE = (() => {
  const rnd = mulberry32(3);
  const a = new Float32Array(RAIN * 4); // x, y, z, speed
  for (let i = 0; i < RAIN; i++) {
    a[i * 4] = (rnd() - 0.5) * 18;
    a[i * 4 + 1] = (rnd() - 0.5) * 14;
    a[i * 4 + 2] = (rnd() - 0.5) * 12 - 1;
    a[i * 4 + 3] = 5 + rnd() * 5;
  }
  return a;
})();

export function TurbineAssembly({ animate, weather }: { animate: boolean; weather: WeatherKind | null }) {
  const rotor = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const plate = useRef<THREE.Group>(null);
  const rain = useRef<THREE.LineSegments>(null);
  const dust = useRef<THREE.Points>(null);
  const spin = useRef(0);
  const width = useThree((s) => s.size.width);
  const narrow = width < 700;

  const blade = useMemo(() => bladeGeometry(), []);
  const plateSeg = useMemo(() => circuitPlate(), []);
  const rainInit = useMemo(() => new Float32Array(RAIN * 6), []);
  const dustInit = useMemo(() => {
    const rnd = mulberry32(8);
    const a = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) { a[i * 3] = (rnd() - 0.5) * 14; a[i * 3 + 1] = (rnd() - 0.5) * 9; a[i * 3 + 2] = (rnd() - 0.5) * 10; }
    return a;
  }, []);
  const angles = useMemo(() => Array.from({ length: BLADES }, (_, i) => (i / BLADES) * Math.PI * 2), []);

  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#9aa3a1", metalness: 1, roughness: 0.34 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3a4243", metalness: 0.85, roughness: 0.5 }), []);
  const concrete = useMemo(() => new THREE.MeshStandardMaterial({ color: "#2b3234", metalness: 0, roughness: 0.95 }), []);
  const amberMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C38B53", metalness: 0.6, roughness: 0.4, emissive: "#C38B53", emissiveIntensity: 0.45 }), []);

  useFrame((state, dt) => {
    const camera = state.camera;
    const p = scrollState.progress;
    const px = animate ? state.pointer.x : 0;
    const py = animate ? state.pointer.y : 0;
    // camera dollies from a wide establishing shot into the rotor as the page scrolls
    const ease = p * p * (3 - 2 * p);
    const baseZ = narrow ? 13 : 9.5;
    const z = THREE.MathUtils.lerp(baseZ, 2.4, ease);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 4, dt);
    // off-axis framing: object sits right of centre (above the type on mobile), recentring as we dolly in
    const sx = narrow ? 0 : -2.3, sy = narrow ? -1.6 : 0;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, sx * (1 - ease) + px * 0.6, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2 + sy * (1 - ease) + py * 0.4, 2.5, dt);
    camera.lookAt(camera.position.x, camera.position.y * 0.3, 0);

    if (!animate) return;
    spin.current += dt * (0.55 + ease * 7);
    if (rotor.current) rotor.current.rotation.z = -spin.current;
    if (plate.current) plate.current.rotation.z += dt * 0.02;
    if (rings.current) {
      const t = state.clock.elapsedTime;
      rings.current.children.forEach((c, i) => {
        c.rotation.x = Math.sin(t * 0.25 + i * 1.7) * 0.22 + (i - 1) * 0.5;
        c.rotation.y = Math.cos(t * 0.2 + i) * 0.3;
        c.rotation.z += dt * (0.05 + i * 0.03) * (i % 2 ? -1 : 1);
      });
    }
    // precipitation follows the visitor's real weather (none for clear / cloudy / fog)
    const pr = weather ? PRECIP[weather] : undefined;
    const geo = rain.current?.geometry;
    const ra = geo?.getAttribute("position");
    if (geo) geo.setDrawRange(0, (pr?.n ?? 0) * 2);
    if (ra && pr) {
      const arr = ra.array as Float32Array;
      const t = state.clock.elapsedTime;
      for (let i = 0; i < pr.n; i++) {
        let y = RAIN_BASE[i * 4 + 1] - ((t * RAIN_BASE[i * 4 + 3] * pr.v) % 14);
        if (y < -7) y += 14;
        const x = RAIN_BASE[i * 4] - y * 0.04 * (1 - pr.sway) + Math.sin(t * 0.6 + i) * 0.25 * pr.sway;
        const zz = RAIN_BASE[i * 4 + 2];
        arr[i * 6] = x; arr[i * 6 + 1] = y; arr[i * 6 + 2] = zz;
        arr[i * 6 + 3] = x - 0.015 * (1 - pr.sway); arr[i * 6 + 4] = y + pr.len; arr[i * 6 + 5] = zz;
      }
      ra.needsUpdate = true;
    }
    if (dust.current) dust.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <group>
      {/* architecture: concrete pillars, ceiling beam, floor */}
      <mesh material={concrete} position={[-6.2, 0, -4.5]}><boxGeometry args={[1.6, 16, 1.6]} /></mesh>
      <mesh material={concrete} position={[6.4, 0, -5.5]}><boxGeometry args={[1.8, 16, 1.8]} /></mesh>
      <mesh material={concrete} position={[0, 6.2, -5]}><boxGeometry args={[18, 0.9, 1.4]} /></mesh>
      <mesh material={concrete} position={[0, -3.6, -2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 30]} /></mesh>

      {/* circuit-trace plate behind the rotor (the digital half) */}
      <group ref={plate} position={[0, 0, -0.6]}>
        <lineSegments>
          <bufferGeometry><bufferAttribute attach="attributes-position" args={[plateSeg, 3]} /></bufferGeometry>
          <lineBasicMaterial color="#596C76" transparent opacity={0.75} />
        </lineSegments>
      </group>

      {/* suspended rings on cables */}
      <group ref={rings}>
        {[2.7, 3.35, 4.1].map((r, i) => (
          <mesh key={r} material={i === 1 ? amberMat : steel} position={[0, 0, -0.9 - i * 0.5]}>
            <torusGeometry args={[r, i === 1 ? 0.014 : 0.03, 14, 160]} />
          </mesh>
        ))}
      </group>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array([-1.8, 2.1, -0.9, -1.2, 8, -3, 1.8, 2.1, -0.9, 1.3, 8, -3, -2.6, -0.6, -1.4, -3.4, 8, -4, 2.6, -0.6, -1.4, 3.3, 8, -4]), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#444B4C" />
      </lineSegments>

      {/* turbine: housing + rotor */}
      <mesh material={steel}><torusGeometry args={[1.62, 0.07, 24, 160]} /></mesh>
      <mesh material={dark} position={[0, 0, -0.05]}><torusGeometry args={[1.74, 0.04, 16, 160]} /></mesh>
      <group ref={rotor}>
        <mesh material={steel} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.36, 0.32, 56]} /></mesh>
        <mesh material={amberMat} position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.05, 32]} /></mesh>
        {angles.map((a, i) => (
          <group key={i} rotation={[0, 0, a]}>
            <mesh geometry={blade} material={steel} rotation={[0.45, 0, 0]} position={[0, 0, -0.03]} />
          </group>
        ))}
      </group>

      {/* weather */}
      <lineSegments ref={rain} frustumCulled={false}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[rainInit, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#B6B9B3" transparent opacity={0.22} />
      </lineSegments>
      <points ref={dust} frustumCulled={false}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[dustInit, 3]} /></bufferGeometry>
        <pointsMaterial color="#E9E6DE" size={1.8} sizeAttenuation={false} transparent opacity={0.35} />
      </points>
    </group>
  );
}
