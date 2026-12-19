import { Metadata } from "next";
import { Hero } from "@/components/hero";
import { ProductGrid } from "@/components/product-grid";
import { Features } from "@/components/features";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Interactive 3D Product Showcase",
  description: "Experience products in 3D with real-time customization, AR preview, and seamless checkout",
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProductGrid />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
}