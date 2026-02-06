"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
    count?: number;
}

export function ParticleField({ count = 500 }: ParticleFieldProps) {
    const pointsRef = useRef<THREE.Points>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    // Generate random particle positions
    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);

        const colorPalette = [
            new THREE.Color("#00ffff"), // Cyan
            new THREE.Color("#00ffff"), // Cyan
            new THREE.Color("#00ffff"), // Cyan
            new THREE.Color("#ffffff"), // White
        ];

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;

            // Random positions in a sphere
            const radius = Math.random() * 10 + 5;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi) - 5;

            // Random colors from palette
            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;

            // Random sizes
            sizes[i] = Math.random() * 3 + 1;
        }

        return { positions, colors, sizes };
    }, [count]);

    // Track mouse for interaction
    useMemo(() => {
        if (typeof window !== "undefined") {
            const handleMouseMove = (e: MouseEvent) => {
                mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
                mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
            };
            window.addEventListener("mousemove", handleMouseMove);
            return () => window.removeEventListener("mousemove", handleMouseMove);
        }
    }, []);

    // Animate particles
    useFrame((state) => {
        if (pointsRef.current) {
            const time = state.clock.elapsedTime;

            // Slow rotation
            pointsRef.current.rotation.y = time * 0.05;
            pointsRef.current.rotation.x = Math.sin(time * 0.03) * 0.1;

            // Mouse influence on rotation
            pointsRef.current.rotation.x += mouseRef.current.y * 0.05;
            pointsRef.current.rotation.y += mouseRef.current.x * 0.05;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[particles.colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
}
