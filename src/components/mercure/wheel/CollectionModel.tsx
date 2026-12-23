"use client";

import { Component, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type Props = { model: string; label: string; className?: string };

/** Warming the GLTF loader uses its shared cache without opening a WebGL canvas. */
export function preloadCollectionModel(url: string) {
  useGLTF.preload(url);
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback: (message: string) => ReactNode; resetKey: string },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error("[Mercure 3D] Model failed to load:", this.props.resetKey, error);
  }

  componentDidUpdate(previous: Readonly<{ resetKey: string }>) {
    if (previous.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    return this.state.error
      ? this.props.fallback(this.state.error.message)
      : this.props.children;
  }
}

function ModelScene({ url, onReady }: { url: string; onReady: () => void }) {
  const { scene } = useGLTF(url);
  const { camera, invalidate } = useThree();

  // GLB exports have different scales and origins. Normalise each model so
  // even a far-off-origin Meshy export remains visible in the same viewport.
  const { object, position, scale } = useMemo(() => {
    const object = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(object);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const largest = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(largest) || largest <= 0) {
      throw new Error("Model has no visible geometry.");
    }

    object.traverse(child => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });

    const scale = 3.05 / largest;
    return {
      object,
      scale,
      position: [-center.x * scale, -center.y * scale, -center.z * scale] as [number, number, number],
    };
  }, [scene]);

  useEffect(() => {
    camera.position.set(0, 0.9, 5.9);
    camera.lookAt(0, 0, 0);
    invalidate();
    onReady();
  }, [camera, invalidate, onReady, url]);

  return <group position={position} scale={scale}><primitive object={object} /></group>;
}

function ModelUnavailable({ label }: { label: string }) {
  return <div role="status" className="flex h-full w-full items-center justify-center text-center text-xs text-walnut/65">3D preview unavailable for {label}</div>;
}

export default function CollectionModel({ model, label, className = "" }: Props) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const canvas = document.createElement("canvas");
    try {
      setSupported(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, [model]);

  const fallback = () => <ModelUnavailable label={label} />;

  return (
    <div className={"relative h-full w-full " + className} aria-label={label + " rotatable 3D model"}>
      {supported === null ? (
        <div role="status" className="flex h-full w-full items-center justify-center text-xs text-walnut/65">Preparing 3D viewer…</div>
      ) : supported === false ? fallback() : (
        <ModelErrorBoundary resetKey={model} fallback={fallback}>
          <div className="relative h-full w-full">
            {!ready && (
              <div className="pointer-events-none absolute inset-0">
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[.12em] text-walnut/60">
                  Loading 3D model…
                </span>
              </div>
            )}
            <Canvas
              camera={{ position: [0, 0.9, 5.9], fov: 39, near: 0.01, far: 200 }}
              dpr={[1, 1.25]}
              gl={{ alpha: true, antialias: true, powerPreference: "default", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.85 }}
              style={{ position: "relative", zIndex: 1, background: "transparent", touchAction: "none", cursor: "grab" }}
            >
              <ambientLight intensity={0.65} />
              <hemisphereLight args={[0xfff9ef, 0xb7a18a, 0.65]} />
              <directionalLight position={[4, 7, 5]} intensity={1.4} />
              <directionalLight position={[-5, 3, -4]} intensity={0.45} />
              <Suspense fallback={null}>
                <ModelScene url={model} onReady={() => setReady(true)} />
              </Suspense>
              <OrbitControls
                makeDefault
                enableRotate
                enableDamping
                dampingFactor={0.1}
                enablePan={false}
                enableZoom={false}
                minPolarAngle={0.1}
                maxPolarAngle={Math.PI - 0.1}
                rotateSpeed={0.85}
              />
            </Canvas>
          </div>
        </ModelErrorBoundary>
      )}
    </div>
  );
}
