"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ProductCard } from "./product-card";
import { ProductViewer3D } from "./product/ProductViewer3D";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const sampleProducts = [
  {
    id: "1",
    name: "Aura Pro Headphones",
    price: 349,
    description: "Premium wireless headphones with adaptive ANC",
    modelUrl: "/models/headphones.glb",
    posterUrl: "/images/headphones-poster.jpg",
    colors: [
      { name: "Obsidian", hex: "#0A0A0F" },
      { name: "Silver", hex: "#C0C0C0" },
      { name: "Gold", hex: "#D4AF37" },
      { name: "Midnight", hex: "#1A1A2E" },
    ],
    features: ["40hr Battery", "Adaptive ANC", "LDAC Codec", "Multipoint"],
  },
  {
    id: "2",
    name: "Lumina Desk Lamp",
    price: 129,
    description: "Smart desk lamp with circadian lighting",
    modelUrl: "/models/lamp.glb",
    posterUrl: "/images/lamp-poster.jpg",
    colors: [
      { name: "Matte White", hex: "#FAFAFA" },
      { name: "Charcoal", hex: "#2D2D2D" },
      { name: "Sage", hex: "#8A9A8A" },
      { name: "Terracotta", hex: "#C46A4E" },
    ],
    features: ["Circadian Rhythm", "Gesture Control", "Wireless Charging", "App Control"],
  },
  {
    id: "3",
    name: "Orbit Mechanical Keyboard",
    price: 249,
    description: "Customizable mechanical keyboard with hot-swap switches",
    modelUrl: "/models/keyboard.glb",
    posterUrl: "/images/keyboard-poster.jpg",
    colors: [
      { name: "Graphite", hex: "#1C1C1C" },
      { name: "Arctic", hex: "#F0F0F0" },
      { name: "Rose", hex: "#E8B4B8" },
      { name: "Forest", hex: "#2D4A3D" },
    ],
    features: ["Hot-swap PCB", "Gasket Mount", "QMK/VIA", "Aluminum Case"],
  },
  {
    id: "4",
    name: "Voyager Backpack",
    price: 189,
    description: "Modular travel backpack with tech organization",
    modelUrl: "/models/backpack.glb",
    posterUrl: "/images/backpack-poster.jpg",
    colors: [
      { name: "Black", hex: "#0D0D0D" },
      { name: "Navy", hex: "#1B2A4A" },
      { name: "Olive", hex: "#4A5D3B" },
      { name: "Sand", hex: "#D4C4B0" },
    ],
    features: ["30L Capacity", "Laptop 16''", "Waterproof", "Modular Pouches"],
  },
];

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = React.useState<typeof sampleProducts[0] | null>(null);
  const [viewMode, setViewMode] = React.useState<"grid" | "viewer">("grid");

  if (viewMode === "viewer" && selectedProduct) {
    return (
      <motion.div
        key="viewer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen"
      >
        <div className="fixed top-4 left-4 right-4 z-50 flex justify-between items-center px-4">
          <Button variant="ghost" size="icon" onClick={() => setViewMode("grid")} aria-label="Back to products">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </Button>
          <div className="flex items-center gap-4">
            <span className="text-body-sm text-muted-foreground">Viewing in 3D</span>
            <Button size="sm" onClick={() => setViewMode("grid")}>Exit 3D View</Button>
          </div>
        </div>

        <div className="relative w-full h-screen">
          <ProductViewer3D
            modelUrl={selectedProduct.modelUrl}
            posterUrl={selectedProduct.posterUrl}
            productName={selectedProduct.name}
            price={selectedProduct.price}
            colors={selectedProduct.colors}
          />
        </div>
      </motion.div>
    );
  }

  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs, reveal: revealCards } = useStaggerReveal(sampleProducts.length, {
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
    <section id="products" className="section bg-surface/30">
      <div className="container-custom">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-display-md font-display font-bold mb-4">Featured Products</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Each product features a fully interactive 3D model with real-time material switching,
            lighting controls, and AR preview capabilities.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Product showcase"
        >
          {sampleProducts.map((product, index) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[index] = el as HTMLElement | null;
              }}
              key={product.id}
              className="opacity-0"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <ProductCard
                product={product}
                onView3D={() => {
                  setSelectedProduct(product);
                  setViewMode("viewer");
                }}
              />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <a href="/catalog">View All Products →</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}