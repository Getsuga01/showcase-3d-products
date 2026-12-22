"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useCallback, RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hook que aplica animação de entrada stagger (revelação em sequência)
 * a uma lista de elementos via ref. Ideal para grids de cards, features,
 * hero sections e qualquer grupo que precise de "vida" ao carregar.
 *
 * @param itemCount - número de itens na lista
 * @param options - duração, delay entre itens, easing, e se deve usar ScrollTrigger
 */
export function useStaggerReveal(
  itemCount: number,
  options: {
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: any;
    y?: number;
    opacity?: number;
    useScrollTrigger?: boolean;
    container?: RefObject<HTMLElement | null>;
  } = {}
) {
  const {
    duration = 0.5,
    stagger = 0.06,
    delay = 0,
    ease = "back.out(1.4)",
    y = 16,
    opacity = 0,
    useScrollTrigger = false,
    container,
  } = options;

  const refs = useRef<(HTMLElement | null)[]>([]);

  const reveal = useCallback(() => {
    gsap.from(refs.current.filter(Boolean) as HTMLElement[], {
      opacity,
      y,
      duration,
      stagger: { each: stagger, from: "start", grid: "auto" },
      delay,
      ease,
      ...(useScrollTrigger && container?.current
        ? { scrollTrigger: { trigger: container.current, start: "top 85%", once: true } }
        : {}),
    });
  }, [duration, stagger, delay, ease, y, opacity, useScrollTrigger, container]);

  useEffect(() => {
    if (!useScrollTrigger) {
      reveal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { refs, reveal };
}

/**
 * Anima um único elemento na montagem (ex.: título do hero, CTA).
 */
export function useRevealOnMount(
  ref: RefObject<HTMLElement | null>,
  options: {
    duration?: number;
    delay?: number;
    ease?: any;
    y?: number;
    opacity?: number;
  } = {}
) {
  const { duration = 0.6, delay = 0, ease = [0.16, 1, 0.3, 1], y = 20, opacity = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el, { opacity, y, duration, delay, ease });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Limpa animações GSAP ao desmontar (evita vazamentos em navegação Next.js).
 */
export function useCleanupGSAP() {
  useEffect(() => {
    return () => {
      gsap.killTweensOf("*");
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}
