"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, Box, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRevealOnMount } from "@/lib/gsap";

export function Hero() {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useRevealOnMount(h1Ref, {
    duration: 0.8,
    delay: 0.2,
    ease: "back.out(1.4)",
    y: 30,
    opacity: 0,
  });

  useRevealOnMount(subRef, {
    duration: 0.8,
    delay: 0.4,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  useRevealOnMount(ctaRef, {
    duration: 0.8,
    delay: 0.6,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Decorative brutalist elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

      {/* Top-left accent block */}
      <div className="absolute top-8 left-8 w-24 h-1 bg-accent" />
      <div className="absolute top-8 left-8 h-24 w-1 bg-accent" />

      {/* Bottom-right accent block */}
      <div className="absolute bottom-8 right-8 w-24 h-1 bg-primary" />
      <div className="absolute bottom-8 right-8 h-24 w-1 bg-primary" />

      {/* Floating accent circles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

      <motion.div
        className="relative container-custom px-4 md:px-8 lg:px-16 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-border/50"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-body-sm font-medium text-foreground font-alt tracking-wider uppercase">
              New: Real-time 3D Customization
            </span>
          </motion.div>

          <motion.div ref={h1Ref} className="relative">
            <h1 className="text-display-xl font-serif font-bold tracking-tight mb-6 text-balance leading-[0.9]">
              Experience Products in{" "}
              <span className="relative inline-block">
                <span className="gradient-text">True 3D</span>
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent" />
              </span>
            </h1>
          </motion.div>

          <motion.p ref={subRef} className="text-body-lg text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
            Rotate, customize, and explore every detail. Real-time materials, lighting, and AR preview —
            all in your browser. No app required.
          </motion.p>

          <motion.div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="xl" className="group" asChild>
              <a href="/demo">
                <span>Explore Demo</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="/docs">View Documentation</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-8 text-body-sm text-muted-foreground/70"
          >
            <FeatureBadge icon={Box} label="WebGL / Three.js" />
            <FeatureBadge icon={Zap} label="60fps Performance" />
            <FeatureBadge icon={Globe} label="Works Everywhere" />
            <FeatureBadge icon={Sparkles} label="AR Ready" />
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}

function FeatureBadge({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 glass rounded-full border border-border/50">
      <Icon className="h-3.5 w-3.5 text-primary" />
      <span className="font-medium font-alt">{label}</span>
    </span>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-caption uppercase tracking-wider font-alt">Scroll</span>
      <div className="w-0.5 h-6 bg-border" />
    </motion.div>
  );
}
