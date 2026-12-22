"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Github, Twitter, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRevealOnMount } from "@/lib/gsap";

export function CTA() {
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useRevealOnMount(h2Ref, {
    duration: 0.8,
    delay: 0.2,
    ease: "back.out(1.4)",
    y: 30,
    opacity: 0,
  });

  useRevealOnMount(pRef, {
    duration: 0.8,
    delay: 0.4,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  useRevealOnMount(btnRef, {
    duration: 0.8,
    delay: 0.6,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

      {/* Decorative accent lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
      <div className="absolute bottom-0 right-0 w-full h-1 bg-primary" />

      <div className="container-custom relative z-10">
        <div ref={h2Ref} className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6 border border-border/50"
          >
            <span className="relative h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-body-sm font-medium text-foreground font-alt">Ready to transform your product pages?</span>
          </motion.span>

          <motion.h2
            ref={pRef?.current ? undefined : undefined}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-display-lg font-serif font-bold mb-6 text-balance leading-[1.05]"
          >
            Start Building{" "}
            <span className="relative inline-block gradient-text">
              Today
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent" />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-body-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed"
          >
            Clone the repo, add your models, and deploy in minutes. Free for personal and commercial use.
          </motion.p>

          <motion.div ref={btnRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Button size="xl" className={cn("group", "border-2 border-primary hover:bg-primary hover:text-primary-foreground")} asChild>
              <a href="https://github.com/Getsuga01/showcase-3d-products">
                <Github className="h-5 w-5 mr-2" />
                <span>View on GitHub</span>
                <ArrowRight className="h-5 w-5 ml-2 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <a href="/demo">Try Live Demo</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center justify-center gap-6 text-muted-foreground/50"
          >
            <a href="#" className={cn("flex items-center gap-1.5 hover:text-primary transition-colors duration-200 focus-ring", "border-2 border-transparent hover:border-primary/50")} aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className={cn("flex items-center gap-1.5 hover:text-primary transition-colors duration-200 focus-ring", "border-2 border-transparent hover:border-primary/50")} aria-label="Twitter">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className={cn("flex items-center gap-1.5 hover:text-primary transition-colors duration-200 focus-ring", "border-2 border-transparent hover:border-primary/50")} aria-label="Community">
              <MessageCircle className="h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
