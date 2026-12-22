"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Box,
  Zap,
  MousePointer,
  Layers,
  Palette,
  Smartphone,
  Globe,
  Shield,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const features = [
  {
    icon: Box,
    title: "Real-time 3D Rendering",
    description: "WebGL-powered product visualization with PBR materials, dynamic lighting, and shadows at 60fps.",
    highlight: "Three.js + R3F",
  },
  {
    icon: Zap,
    title: "Instant Material Switching",
    description: "Change colors, finishes, and textures in real-time without reloading. GPU-accelerated texture streaming.",
    highlight: "< 50ms swap",
  },
  {
    icon: MousePointer,
    title: "Intuitive Controls",
    description: "Orbit, pan, zoom, and presentation modes. Scroll-triggered animations for immersive storytelling.",
    highlight: "GSAP + Lenis",
  },
  {
    icon: Layers,
    title: "Exploded Views & Annotations",
    description: "Show internal components with animated exploded views. Hotspots with rich media annotations.",
    highlight: "Interactive",
  },
  {
    icon: Palette,
    title: "Dynamic Lighting Studio",
    description: "HDRI environments, custom light rigs, and real-time shadow adjustment. Save and share presets.",
    highlight: "Studio-grade",
  },
  {
    icon: Smartphone,
    title: "AR & WebXR Ready",
    description: "One-click AR preview on iOS/Android. WebXR support for VR headsets. No app installation required.",
    highlight: "ARKit/ARCore",
  },
  {
    icon: Globe,
    title: "Global CDN Delivery",
    description: "Optimized GLTF/GLB delivery with progressive loading, mesh compression, and texture streaming.",
    highlight: "Edge cached",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "DRM-protected models, watermarking, access control, and audit logs. SOC 2 compliant infrastructure.",
    highlight: "SOC 2 Type II",
  },
];

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs } = useStaggerReveal(features.length, {
    duration: 0.5,
    stagger: 0.06,
    ease: "back.out(1.4)",
    y: 16,
    opacity: 0,
    useScrollTrigger: true,
    container: gridRef,
  });

  useRevealOnMount(headerRef, {
    duration: 0.6,
    delay: 0.1,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  return (
    <section id="features" className="section">
      <div className="container-custom">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-display-md font-display font-bold mb-4">Built for Production</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Every feature designed for real-world scale — from indie creators to enterprise teams.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[index] = el as HTMLElement | null;
              }}
              key={feature.title}
              className="group opacity-0"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <FeatureCard feature={feature} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: typeof features[0] }) {
  const Icon = feature.icon;
  return (
    <div className="card h-full group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-heading-sm font-semibold group-hover:text-primary transition-colors">
            {feature.title}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <p className="text-body-sm text-muted-foreground mb-4">{feature.description}</p>
        <span className="inline-flex items-center gap-1 px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
          {feature.highlight}
        </span>
      </div>
    </div>
  );
}