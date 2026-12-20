"use client";

import * as React from "react";
import { Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

interface GroupProps extends React.HTMLAttributes<THREE.Group> {
  dispose?: null;
}

const Group = React.forwardRef<THREE.Group, GroupProps>((props, ref) =>
  React.createElement('group', { ref, ...props })
);

interface PrimitiveProps extends React.HTMLAttributes<THREE.Object3D> {
  object: THREE.Object3D | null | undefined;
}

const Primitive = React.forwardRef<THREE.Object3D, PrimitiveProps>((props, ref) =>
  React.createElement('primitive', { ref, ...props })
);
import {
  Html,
  OrbitControls,
  Environment,
  PresentationControls,
  Center,
  Stage,
  ContactShadows,
  Effects,
  MeshReflectorMaterial,
  useGLTF,
} from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Loader2, RotateCcw, Expand, Minimize, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// Light wrapper components
interface DirectionalLightProps extends React.HTMLAttributes<THREE.DirectionalLight> {
  position?: [number, number, number];
  intensity?: number;
  castShadow?: boolean;
  "shadow-mapSize"?: number;
}

const DirectionalLight = React.forwardRef<THREE.DirectionalLight, DirectionalLightProps>((props, ref) => {
  const { position, intensity, castShadow, "shadow-mapSize": shadowMapSize, ...rest } = props;
  return React.createElement('directionalLight', { ref, position, intensity, castShadow, "shadow-mapSize": shadowMapSize, ...rest });
});

interface AmbientLightProps extends React.HTMLAttributes<THREE.AmbientLight> {
  intensity?: number;
}

const AmbientLight = React.forwardRef<THREE.AmbientLight, AmbientLightProps>((props, ref) => {
  const { intensity, ...rest } = props;
  return React.createElement('ambientLight', { ref, intensity, ...rest });
});

interface AutoRotateProps {
  speed?: number;
}

const AutoRotate = ({ speed = 0.5 }: AutoRotateProps) => {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x = Math.cos(performance.now() * speed * 0.001) * 3;
    camera.position.z = Math.sin(performance.now() * speed * 0.001) * 3;
    camera.lookAt(0, 0.3, 0);
  });
  return null;
};

gsap.registerPlugin(ScrollTrigger);

interface ProductViewer3DProps {
  modelUrl: string;
  posterUrl?: string;
  productName: string;
  price: number;
  currency?: string;
  colors: { name: string; hex: string; textureUrl?: string }[];
  initialColor?: number;
  className?: string;
  autoRotate?: boolean;
  enableScrollControls?: boolean;
}

const ModelWrapper = React.forwardRef<
  THREE.Group | null,
  { modelUrl: string; posterUrl?: string; onLoad: () => void; colors: ProductViewer3DProps["colors"]; initialColor: number }
>(({ modelUrl, posterUrl, onLoad, colors, initialColor }, forwardedRef) => {
  const ref = React.useRef<THREE.Group | null>(null);
  const [activeColor, setActiveColor] = React.useState(initialColor);
  const { nodes, materials } = useGLTF(modelUrl);

  React.useImperativeHandle<THREE.Group | null, THREE.Group | null>(forwardedRef, () => ref.current, []);

  React.useEffect(() => {
    onLoad();
  }, [onLoad]);

  React.useEffect(() => {
    if (!ref.current || !materials) return;

    ref.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const material = child.material as THREE.MeshStandardMaterial;
        if (material) {
          material.color.set(colors[activeColor].hex);
          material.needsUpdate = true;
        }
      }
    });
  }, [activeColor, colors, materials]);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
    }
  });

  return (
    <Group ref={ref} dispose={null}>
      <Primitive object={nodes?.Scene || nodes?.Model || nodes?.default} />
    </Group>
  );
});

const ColorContext = React.createContext<{
  activeColor: number;
  setActiveColor: (index: number) => void;
} | null>(null);

export function ProductViewer3D({
  modelUrl,
  posterUrl,
  productName,
  price,
  currency = "USD",
  colors,
  initialColor = 0,
  className,
  autoRotate = true,
  enableScrollControls = true,
}: ProductViewer3DProps) {
  const [loaded, setLoaded] = React.useState(false);
  const [activeColor, setActiveColor] = React.useState(initialColor);
  const [viewMode, setViewMode] = React.useState<"orbit" | "presentation">("orbit");
  const modelRef = React.useRef<THREE.Group | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const formatPrice = (p: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 0 }).format(p);

  React.useEffect(() => {
    if (!enableScrollControls) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          if (modelRef.current) {
            gsap.to(modelRef.current.rotation, {
              y: self.progress * Math.PI * 2,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [enableScrollControls]);

  return (
    <motion.div
      ref={containerRef}
      className={cn("relative w-full aspect-[4/3] lg:aspect-[1/1] overflow-hidden", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <AnimatePresence mode="wait">
        {!loaded && (
          <motion.div
            key="loading"
            className="absolute inset-0 flex items-center justify-center bg-surface/50 backdrop-blur-sm z-10"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-body-md text-muted-foreground">Loading 3D model...</p>
              <p className="text-body-sm text-muted-foreground/60">{productName}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Canvas
        camera={{ position: [0, 0.5, 3], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        shadows={true}
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }}
      >
        <Suspense fallback={null}>
          <ColorContext.Provider value={{ activeColor, setActiveColor }}>
            <ModelWrapper
              ref={modelRef}
              modelUrl={modelUrl}
              posterUrl={posterUrl}
              onLoad={() => setLoaded(true)}
              colors={colors}
              initialColor={initialColor}
            />
          </ColorContext.Provider>
        </Suspense>

        <Environment
          preset="studio"
          background={false}
        />

        <DirectionalLight position={[5, 10, 7]} intensity={2} castShadow shadow-mapSize={2048} />
        <DirectionalLight position={[-5, 5, -5]} intensity={1} />
        <AmbientLight intensity={0.5} />

        {viewMode === "orbit" && (
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 1.8}
            minZoom={0.5}
            maxZoom={5}
            target={[0, 0.3, 0]}
          />
        )}

        {viewMode === "presentation" && <PresentationControls global={false} />}
        {autoRotate && viewMode === "orbit" && <AutoRotate speed={0.3} />}

        <ContactShadows opacity={0.15} scale={15} blur={2} far={10} position={[0, -0.5, 0]} />
      </Canvas>

      <AnimatePresence mode="wait">
        {loaded && (
          <motion.div
            key="controls"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between px-4"
          >
            <div className="flex items-center gap-2">
              <span className="text-caption text-muted-foreground uppercase tracking-wider">Color:</span>
              <div className="flex items-center gap-1.5">
                {colors.map((color, i) => (
                  <motion.button
                    key={color.name}
                    onClick={() => setActiveColor(i)}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 transition-all duration-fast",
                      "relative overflow-hidden",
                      i === activeColor
                        ? "border-primary scale-110 shadow-glow"
                        : "border-transparent hover:border-border-hover"
                    )}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    aria-pressed={i === activeColor}
                    whileTap={{ scale: 0.9 }}
                  >
                    {i === activeColor && (
                      <motion.span
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                        className="absolute inset-0 flex items-center justify-center text-primary-foreground"
                      >
                        <Check className="h-4 w-4" />
                      </motion.span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode((v) => (v === "orbit" ? "presentation" : "orbit"))}
                className="btn btn-ghost btn-sm gap-1.5"
                aria-label={viewMode === "orbit" ? "Enter presentation mode" : "Exit presentation mode"}
              >
                {viewMode === "orbit" ? <Expand className="h-4 w-4" /> : <Minimize className="h-4 w-4" />}
                <span className="hidden sm:inline">{viewMode === "orbit" ? "Present" : "Orbit"}</span>
              </button>
              <button className="btn btn-ghost btn-sm gap-1.5" aria-label="Reset view">
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {loaded && (
          <motion.div
            key="info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute bottom-4 left-4 md:bottom-auto md:left-auto md:top-4 md:right-4 max-w-xs"
          >
            <motion.div
              className="glass-elevated p-4 rounded-xl"
              whileHover={{ y: -2, boxShadow: "var(--shadow-glow-lg)" }}
            >
              <h3 className="text-heading-sm font-semibold mb-1">{productName}</h3>
              <p className="text-heading-lg font-bold gradient-text">{formatPrice(price)}</p>
              <p className="text-body-sm text-muted-foreground mt-2">
                Available in {colors.length} color{colors.length > 1 ? "s" : ""}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}