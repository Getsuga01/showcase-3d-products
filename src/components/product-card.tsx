"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Box, Eye, Heart, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    description: string;
    colors: { name: string; hex: string }[];
    features: string[];
  };
  onView3D: () => void;
}

export function ProductCard({ product, onView3D }: ProductCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden h-full flex flex-col nooise-overlay",
        "border-2 border-border hover:border-primary/50 transition-colors duration-300"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden mb-4">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Box className="h-16 w-16 text-muted-foreground/30" />
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <motion.button
            className={cn(
              "btn btn-ghost btn-icon h-9 w-9 glass focus-ring",
              "border-2 border-border hover:border-primary"
            )}
            aria-label="Add to favorites"
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
          >
            <Heart className="h-4 w-4" />
          </motion.button>
          <motion.button
            className={cn(
              "btn btn-ghost btn-icon h-9 w-9 glass focus-ring",
              "border-2 border-border hover:border-primary"
            )}
            aria-label="Quick view"
            whileTap={{ scale: 0.85 }}
            whileHover={{ scale: 1.1 }}
          >
            <Eye className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-heading-sm font-semibold group-hover:text-primary transition-colors duration-200">
            {product.name}
          </h3>
          <span className="text-heading-md font-bold gradient-text whitespace-nowrap">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="text-body-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center gap-1.5 mb-4" role="group" aria-label="Available colors">
          {product.colors.slice(0, 4).map((color, i) => (
            <motion.button
              key={color.name}
              className={cn(
                "h-6 w-6 rounded-full border-2 transition-all duration-200 focus-ring",
                "border-transparent hover:border-primary/50"
              )}
              style={{ backgroundColor: color.hex, borderColor: i === 0 ? "hsl(var(--primary))" : "transparent" }}
              aria-label={color.name}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.15 }}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-caption text-muted-foreground ml-1 font-alt">
              +{product.colors.length - 4}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-4" aria-label="Key features">
          {product.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className={cn(
                "px-2 py-0.5 text-caption bg-secondary text-secondary-foreground rounded",
                "border border-border/50 hover:bg-primary/10 hover:text-primary transition-colors duration-200"
              )}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      <CardFooter className="pt-0 border-t border-border/50">
        <Button
          className={cn("w-full focus-ring", "border-2 border-primary hover:bg-primary hover:text-primary-foreground")}
          onClick={onView3D}
          variant="default"
        >
          <Box className="h-4 w-4" />
          View in 3D
        </Button>
      </CardFooter>
    </Card>
  );
}
