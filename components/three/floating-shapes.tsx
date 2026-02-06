"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Sphere, MeshTransmissionMaterial, Environment, Stars } from "@react-three/drei";
import * as THREE from "three";

// Glowing orb with transmission material
function GlowingOrb({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const materialRef = useRef<THREE.MeshStandardMaterial>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <icosahedronGeometry args={[1, 2]} />
                <meshStandardMaterial
                    ref={materialRef}
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.8}
                    metalness={0.9}
                    roughness={0.1}
                />
            </mesh>
            {/* Glow layer */}
            <mesh position={position} scale={scale * 1.2}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshBasicMaterial color={color} transparent opacity={0.15} />
            </mesh>
        </Float>
    );
}

// Wireframe ring with animation
function WireframeRing({ position, color, radius = 2, rotationSpeed = 0.5 }: {
    position: [number, number, number];
    color: string;
    radius?: number;
    rotationSpeed?: number;
}) {
    const ringRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (ringRef.current) {
            ringRef.current.rotation.x = state.clock.elapsedTime * rotationSpeed * 0.3;
            ringRef.current.rotation.z = state.clock.elapsedTime * rotationSpeed * 0.5;
        }
    });

    return (
        <Float speed={1.5} floatIntensity={1}>
            <mesh ref={ringRef} position={position}>
                <torusGeometry args={[radius, 0.02, 16, 100]} />
                <meshBasicMaterial color={color} transparent opacity={0.6} />
            </mesh>
        </Float>
    );
}

// DNA-like helix structure
function HelixStructure() {
    const groupRef = useRef<THREE.Group>(null);

    const spheres = useMemo(() => {
        const items = [];
        const count = 30;
        for (let i = 0; i < count; i++) {
            const t = i / count * Math.PI * 4;
            const x1 = Math.cos(t) * 1.5;
            const z1 = Math.sin(t) * 1.5;
            const x2 = Math.cos(t + Math.PI) * 1.5;
            const z2 = Math.sin(t + Math.PI) * 1.5;
            const y = (i / count) * 6 - 3;

            items.push({ pos1: [x1, y, z1] as [number, number, number], pos2: [x2, y, z2] as [number, number, number], t });
        }
        return items;
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <group ref={groupRef} position={[4, 0, -8]}>
            {spheres.map((item, i) => (
                <group key={i}>
                    <mesh position={item.pos1}>
                        <sphereGeometry args={[0.08, 8, 8]} />
                        <meshBasicMaterial color="#00ffff" />
                    </mesh>
                    <mesh position={item.pos2}>
                        <sphereGeometry args={[0.08, 8, 8]} />
                        <meshBasicMaterial color="#00ffff" />
                    </mesh>
                    {/* Connecting line */}
                    <line>
                        <bufferGeometry>
                            <bufferAttribute
                                attach="attributes-position"
                                args={[new Float32Array([...item.pos1, ...item.pos2]), 3]}
                            />
                        </bufferGeometry>
                        <lineBasicMaterial color="#ffffff" transparent opacity={0.2} />
                    </line>
                </group>
            ))}
        </group>
    );
}

// Grid floor effect
function GridFloor() {
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
            <planeGeometry args={[50, 50, 50, 50]} />
            <meshBasicMaterial
                color="#00ffff"
                wireframe
                transparent
                opacity={0.05}
            />
        </mesh>
    );
}

export function FloatingShapes() {
    return (
        <group>
            {/* Stars in background */}
            <Stars
                radius={50}
                depth={50}
                count={1500}
                factor={2}
                saturation={0}
                fade
                speed={0.5}
            />

            {/* Main glowing orbs */}
            <GlowingOrb position={[-3, 1, -4]} color="#00ffff" scale={0.8} />
            <GlowingOrb position={[3.5, -0.5, -5]} color="#00ffff" scale={0.6} />
            <GlowingOrb position={[0, 2.5, -6]} color="#00ffff" scale={0.5} />

            {/* Wireframe rings */}
            <WireframeRing position={[-2, 0, -3]} color="#00ffff" radius={1.5} rotationSpeed={0.3} />
            <WireframeRing position={[2, 1, -4]} color="#00ffff" radius={1} rotationSpeed={0.5} />
            <WireframeRing position={[0, -1, -5]} color="#00ffff" radius={2} rotationSpeed={0.2} />

            {/* DNA Helix */}
            <HelixStructure />

            {/* Grid floor */}
            <GridFloor />

            {/* Accent spheres */}
            {Array.from({ length: 15 }).map((_, i) => {
                const angle = (i / 15) * Math.PI * 2;
                const radius = 4 + Math.random() * 3;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius - 5;
                const y = (Math.random() - 0.5) * 4;
                const colors = ["#00ffff", "#00ffff", "#00ffff"];

                return (
                    <Float key={i} speed={1 + Math.random()} floatIntensity={1}>
                        <mesh position={[x, y, z]}>
                            <sphereGeometry args={[0.05 + Math.random() * 0.1, 8, 8]} />
                            <meshBasicMaterial
                                color={colors[i % 3]}
                                transparent
                                opacity={0.6}
                            />
                        </mesh>
                    </Float>
                );
            })}
        </group>
    );
}
