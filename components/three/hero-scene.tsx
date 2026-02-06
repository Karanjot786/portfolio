"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { FloatingShapes } from "./floating-shapes";
import { ParticleField } from "./particle-field";

interface HeroSceneProps {
    className?: string;
}

export function HeroScene({ className }: HeroSceneProps) {
    return (
        <div className={className}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                dpr={[1, 2]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                }}
            >
                <Suspense fallback={null}>
                    {/* Ambient lighting */}
                    <ambientLight intensity={0.4} />
                    <pointLight position={[10, 10, 10]} intensity={0.8} color="#00ffff" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />

                    {/* 3D Elements */}
                    <ParticleField count={500} />
                    <FloatingShapes />
                </Suspense>
            </Canvas>
        </div>
    );
}
