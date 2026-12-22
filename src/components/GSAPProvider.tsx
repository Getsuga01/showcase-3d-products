"use client";

import { useCleanupGSAP } from "@/lib/gsap";
import { ReactNode } from "react";

/**
 * Client component que registra limpeza de tweens GSAP ao desmontar.
 * Usado no RootLayout para evitar vazamentos entre navegações no Next.js.
 */
export function GSAPProvider({ children }: { children: ReactNode }) {
  useCleanupGSAP();
  return <>{children}</>;
}
