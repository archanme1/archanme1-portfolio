"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

type Mats = { base: THREE.Material; light: THREE.Material; hot: THREE.Material; line: THREE.Material };

function tube(points: [number, number, number][], r = 0.045) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.1);
  return new THREE.TubeGeometry(curve, 48, r, 10, false);
}

function Part({
  id, selected, onSelect, onHover, position, children,
}: {
  id: string; selected: string | null;
  onSelect: (id: string) => void; onHover: (id: string | null) => void;
  position: [number, number, number]; children: (hot: boolean) => React.ReactNode;
}) {
  const g = useRef<THREE.Group>(null);
  const isSel = selected === id;
  useFrame((_, dt) => {
    if (!g.current) return;
    const s = THREE.MathUtils.damp(g.current.scale.x, isSel ? 1.05 : 1, 8, dt);
    g.current.scale.setScalar(s);
  });
  return (
    <group
      ref={g}
      position={position}
      onClick={(e) => { e.stopPropagation(); onSelect(id); }}
      onPointerOver={(e) => { e.stopPropagation(); onHover(id); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = ""; }}
    >
      {children(isSel)}
    </group>
  );
}

function Scene({ selected, onSelect, reduced }: { selected: string | null; onSelect: (id: string) => void; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const onHover = () => {};

  const mats = useMemo<Mats>(() => ({
    base: new THREE.MeshStandardMaterial({ color: "#6b7677", metalness: 0.45, roughness: 0.55 }),
    light: new THREE.MeshStandardMaterial({ color: "#b6b9b3", metalness: 1, roughness: 0.32 }),
    hot: new THREE.MeshStandardMaterial({ color: "#C38B53", emissive: "#C38B53", emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.35 }),
    line: new THREE.MeshStandardMaterial({ color: "#b3794a", metalness: 0.8, roughness: 0.35 }),
  }), []);

  const refrigA = useMemo(() => tube([[-3.1, -0.5, 0.5], [-2.2, -0.5, 0.5], [-1.7, 0.4, 0.5], [-1.0, 0.7, 0.5]]), []);
  const refrigB = useMemo(() => tube([[-3.1, -0.7, 0.3], [-2.0, -0.7, 0.3], [-1.5, 0.2, 0.3], [-1.0, 0.5, 0.3]], 0.03), []);
  const gasPipe = useMemo(() => tube([[0.6, -2.5, 0.8], [2.2, -2.5, 0.8], [2.9, -2.5, 0.8], [2.9, -1.9, 0.8]], 0.06), []);
  const bladeGeo = useMemo(() => new THREE.BoxGeometry(0.5, 0.09, 0.02), []);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g || reduced) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + state.pointer.x * 0.35, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.12 - state.pointer.y * 0.15, 3, dt);
  });
  const fan = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (fan.current && !reduced) fan.current.rotation.z += dt * 3; });

  const m = (hot: boolean, kind: keyof Mats = "base") => (hot ? mats.hot : mats[kind]);
  const P = { selected, onSelect, onHover };

  return (
    <group ref={root} rotation={[0.12, -0.35, 0]}>
      <Part id="outdoor" position={[-4.2, -1.0, 0]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot)}><boxGeometry args={[1.9, 1.5, 1.3]} /></mesh>
            <mesh position={[0, 0, 0.66]} material={m(false, "light")} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.52, 0.03, 10, 48]} /></mesh>
            <group ref={fan} position={[0, 0, 0.67]}>
              {[0, 1, 2, 3, 4].map((i) => (
                <mesh key={i} geometry={bladeGeo} material={m(false, "light")} rotation={[0, 0, (i * Math.PI * 2) / 5]} position={[Math.cos((i * Math.PI * 2) / 5) * 0.25, Math.sin((i * Math.PI * 2) / 5) * 0.25, 0]} />
              ))}
            </group>
          </>
        )}
      </Part>

      <Part id="refrig" position={[0, 0, 0]} {...P}>
        {(hot) => (<><mesh geometry={refrigA} material={m(hot, "line")} /><mesh geometry={refrigB} material={m(hot, "light")} /></>)}
      </Part>

      <Part id="furnace" position={[0, -1.2, 0]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot)}><boxGeometry args={[1.6, 1.8, 1.3]} /></mesh>
            {[-0.45, -0.15, 0.15, 0.45].map((x) => (
              <mesh key={x} position={[x, -0.3, 0.66]} material={m(false, "light")}><boxGeometry args={[0.08, 0.5, 0.02]} /></mesh>
            ))}
            <mesh position={[0, 0.5, 0.66]} material={m(false, "line")}><boxGeometry args={[1.1, 0.06, 0.02]} /></mesh>
          </>
        )}
      </Part>

      <Part id="coil" position={[0, 0.8, 0]} {...P}>
        {(hot) => (
          <>
            {[-1, 1].map((s) => (
              <mesh key={s} rotation={[0, 0, s * 0.55]} position={[s * 0.35, 0, 0]} material={m(hot, "light")}><boxGeometry args={[1.0, 0.06, 1.1]} /></mesh>
            ))}
            {[-0.5, -0.25, 0, 0.25, 0.5].map((z) => (
              <mesh key={z} position={[0, 0.0, z]} material={m(false, "line")} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.015, 0.015, 1.1, 6]} /></mesh>
            ))}
          </>
        )}
      </Part>

      <Part id="handler" position={[0, 2.3, 0]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot)}><boxGeometry args={[1.6, 0.9, 1.3]} /></mesh>
            <mesh position={[0, 0, 0.66]} material={m(false, "light")}><boxGeometry args={[1.2, 0.5, 0.02]} /></mesh>
          </>
        )}
      </Part>

      <Part id="duct" position={[2.9, 2.3, 0]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot)}><boxGeometry args={[2.4, 0.55, 0.55]} /></mesh>
            <mesh position={[0.9, -0.6, 0]} material={m(hot)}><boxGeometry args={[0.55, 0.7, 0.55]} /></mesh>
            {[-0.9, 0, 0.9].map((x) => (
              <mesh key={x} position={[x, 0, 0]} material={m(false, "light")}><boxGeometry args={[0.04, 0.6, 0.6]} /></mesh>
            ))}
          </>
        )}
      </Part>

      <Part id="vent" position={[1.6, 0.9, -0.3]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot, "light")}><cylinderGeometry args={[0.1, 0.1, 3.2, 20]} /></mesh>
            {[-1.2, 0, 1.2].map((y) => (
              <mesh key={y} position={[0, y, 0]} material={m(false, "line")}><cylinderGeometry args={[0.14, 0.14, 0.08, 20]} /></mesh>
            ))}
          </>
        )}
      </Part>

      <Part id="gas" position={[0, 0, 0]} {...P}>
        {(hot) => <mesh geometry={gasPipe} material={m(hot, "line")} />}
      </Part>

      <Part id="stat" position={[4.4, -0.4, 0]} {...P}>
        {(hot) => (
          <>
            <mesh material={m(hot)}><boxGeometry args={[0.55, 0.7, 0.1]} /></mesh>
            <mesh position={[0, 0.08, 0.06]} material={m(false, "line")}><boxGeometry args={[0.36, 0.26, 0.02]} /></mesh>
            <mesh position={[0, -0.22, 0.06]} material={m(false, "light")} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.03, 20]} /></mesh>
          </>
        )}
      </Part>

      {/* floor datum */}
      <gridHelper args={[14, 28, "#444B4C", "#2a3032"]} position={[0, -3.0, 0]} />
    </group>
  );
}

export default function HVACScene({
  selected, onSelect, active, reduced,
}: { selected: string | null; onSelect: (id: string) => void; active: boolean; reduced: boolean }) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.4, 11.5], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 6]} intensity={2.4} />
      <pointLight position={[-5, 1, 4]} intensity={30} color="#C38B53" />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, 3]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#596C76" position={[-5, 0, 2]} scale={[2, 6, 1]} />
      </Environment>
      <Scene selected={selected} onSelect={onSelect} reduced={reduced} />
    </Canvas>
  );
}
