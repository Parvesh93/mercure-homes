"use client";

import { Component, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type Props = { model: string; image: string; label: string; className?: string };

class ModelErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode; resetKey: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(previous: Readonly<{ resetKey: string }>) {
    if (previous.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function LoadedModel({ url, onReady }: { url: string; onReady: () => void }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => scene.clone(true), [scene]);
  useEffect(() => {
    clone.traverse(object => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    onReady();
  }, [clone, onReady]);
  return <Bounds fit clip observe margin={1.3}><Center><primitive object={clone} /></Center></Bounds>;
}

function PreviewFallback({ image, label }: { image: string; label: string }) {
  return <img src={image} alt={label} loading="lazy" className="h-full w-full object-contain object-center" />;
}

/** Rotatable active collection preview. Desktop orbit and scroll pin remain unchanged. */
export default function CollectionModel({ model, image, label, className = "" }: Props) {
  const [supported, setSupported] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(false);
    const canvas = document.createElement("canvas");
    let context: RenderingContext | null = null;
    try { context = canvas.getContext("webgl2") || canvas.getContext("webgl"); } catch {}
    setSupported(Boolean(context));
  }, [model]);
  const fallback = <PreviewFallback image={image} label={label} />;
  return (
    <div className={"relative h-full w-full " + className} aria-label={label + " interactive 3D preview"}>
      {supported ? (
        <ModelErrorBoundary resetKey={model} fallback={fallback}>
          <div className="relative h-full w-full">
            {!ready && <div className="pointer-events-none absolute inset-0 z-0">{fallback}</div>}
            <Canvas key={model} camera={{ position: [3.2, 2.1, 4.8], fov: 38, near: 0.01, far: 1000 }}
              dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
              style={{ background: "transparent", touchAction: "pan-y", cursor: "grab" }}
              onCreated={({ gl }) => gl.setClearColor(0xffffff, 0)}>
              <ambientLight intensity={1.7} />
              <hemisphereLight args={[0xffffff, 0xb4a18b, 2.1]} />
              <directionalLight position={[4, 7, 5]} intensity={3} />
              <directionalLight position={[-5, 3, -4]} intensity={1.1} />
              <Suspense fallback={null}>
                <LoadedModel url={model} onReady={() => setReady(true)} />
              </Suspense>
              <OrbitControls makeDefault enableDamping dampingFactor={0.08} enablePan={false}
                enableZoom={false} minPolarAngle={Math.PI * 0.26} maxPolarAngle={Math.PI * 0.78}
                rotateSpeed={0.7} />
            </Canvas>
          </div>
        </ModelErrorBoundary>
      ) : fallback}
      {supported && ready && <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-medium uppercase tracking-[.18em] text-walnut/50">Drag to rotate 360°</span>}
    </div>
  );
}
