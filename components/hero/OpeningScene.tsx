"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { TurbineAssembly } from "./TurbineAssembly";
import type { WeatherKind } from "@/lib/weather";

export default function OpeningScene({ active, reduced, weather }: { active: boolean; reduced: boolean; weather: WeatherKind | null }) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.5]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0.2, 9.5], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <color attach="background" args={["#15191b"]} />
      <fogExp2 attach="fog" args={["#15191b", weather === "fog" ? 0.15 : weather === "cloudy" ? 0.09 : 0.07]} />
      <ambientLight intensity={0.9} color="#6f8794" />
      {/* sodium streetlight */}
      <pointLight position={[-4.5, 2.2, 3.2]} intensity={160} distance={20} decay={2} color="#C38B53" />
      {/* cold rim light */}
      <directionalLight position={[4, 5, 4]} intensity={2.6} color="#9fb4bf" />
      <spotLight position={[0, 8, 3]} angle={0.6} penumbra={1} intensity={220} color="#E9E6DE" decay={2} />
      <Environment resolution={64}>
        <Lightformer form="rect" intensity={3.2} color="#C38B53" position={[-5, 1, 2]} scale={[2, 6, 1]} />
        <Lightformer form="rect" intensity={3} color="#9fb4bf" position={[5, 2, -2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={2.4} position={[0, 5, 2]} scale={[10, 1.5, 1]} />
      </Environment>
      <TurbineAssembly animate={!reduced} weather={weather} />
    </Canvas>
  );
}
