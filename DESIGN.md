# DESIGN.md — showcase-3d-products

> **Style chosen:** Brutalism (from `Spikesix/32-ui-design-styles` + `ui-ux-pro-max` UI/UX Pro Max)
> **Primary reference:** `ui-design-styles` live specimens, `32-ui-design-styles` style-index.md
> **Generated:** 2026-12-20 via `ui-ux-pro-max` skill + web research

---

## 🧱 Pattern
**Feature‑Rich Showcase**
- Clear feature hierarchy. One key message per card.
- Strong CTA repetition: Hero (sticky) → After features → Bottom.
- Sections (in order):
  1. Hero (value prop)
  2. Feature grid/cards (4‑6 items)
  3. Use cases or benefits
  4. Social proof or logos
  5. CTA

## 🎨 Style — Brutalism
- **Keywords:** Raw, unpolished, stark, high contrast, plain text, default fonts, visible borders, asymmetric, anti‑design.
- **Mode support:** Light + Dark
- **Best for:** Design portfolios, artistic projects, counter‑culture brands, editorial/media sites, tech blogs.
- **Performance:** cost:low | drivers:none
- **Accessibility risk:** low — requires: contrast‑text‑4.5, keyboard, visible focus, reduced‑motion.

### CSS Tokens (Tailwind‑ready)
```css
:root {
  --color-primary: #1C1917;     /* dark charcoal */
  --color-on-primary: #FFFFFF;
  --color-secondary: #44403C;
  --color-on-secondary: #FFFFFF;
  --color-accent: #A16207;      /* gold */
  --color-on-accent: #FFFFFF;
  --color-background: #FAFAF9;
  --color-foreground: #0C0A09;
  --color-card: #FFFFFF;
  --color-card-foreground: #0C0A09;
  --color-muted: #E8ECF0;
  --color-muted-foreground: #475569;
  --color-border: #D6D3D1;
  --color-destructive: #DC2626;
  --color-on-destructive: #FFFFFF;
  --color-ring: #1C1917;
}
```

### Font Pairing (Google Fonts)
- **Cormorant** – luxury, high‑end, fashion, elegant, refined, premium.
- **Montserrat** – geometric, wide, 9 weights.
- **Import:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  ```

### Key Effects (GSAP Motion) — IMPLEMENTADO
- **Stagger list:** `useStaggerReveal` hook em `src/lib/gsap.ts` com `back.out(1.4)`, `grid: 'auto'`, duração 0.5s, stagger 0.06s.
  - Aplicado a: product cards (`product-grid.tsx`), feature cards (`features.tsx`).
  - Disparo via `ScrollTrigger` (entrada no viewport), `once: true`.
- **Reveal on mount:** `useRevealOnMount` hook para cabeçalhos de seção.
- **Limpeza:** `GSAPProvider` em `layout.tsx` chama `useCleanupGSAP` ao desmontar.
- **Reduce‑motion:** CSS `@media (prefers-reduced-motion: reduce)` já presente em `globals.css`.

## 🚀 Melhorias de Domínio de UI/UX — IMPLEMENTADO

### 1. Hero Section
- Tipografia oversized com **Cormorant** (serif) para headlines, **Montserrat** para accents
- Elementos decorativos brutalist: blocos de cor nas esquinas, orbs flutuantes com blur
- Sublinhado decorativo no título (`bg-accent` underline)
- Animação de entrada coordenada com GSAP (`back.out(1.4)`)

### 2. Cards de Produto
- `border-2` com `border-border` default, `hover:border-primary/50`
- Estados de foco visíveis (`.focus-ring`) em todos os botões interativos
- Ícones de ação (favorito, quick view) com `whileTap`/`whileHover` (framer-motion)
- Cores como botões com `hover:scale-115` e `whileTap:scale-0.9`
- Feature tags com `hover:bg-primary/10 hover:text-primary`

### 3. CTA Section
- Linhas decorativas nas bordas (top/left e bottom/right)
- Sublinhado decorativo no título
- Botões com estados hover/focus completos
- Links sociais com `focus-ring` e `hover:border-primary/50`

### 4. Estados de Loading (`src/components/ui/skeleton.tsx`)
- `Skeleton` — pulso animado base
- `SkeletonText` — linhas de texto com largura variável
- `SkeletonAvatar` — avatar circular placeholder
- `SkeletonButton` — botão placeholder
- `SkeletonCard` — card completo placeholder

### 5. Micro-interações Globais (`globals.css`)
- `.focus-ring` — foco visível para teclado
- `.hover-lift` — elevação sutil no hover
- `.hover-scale` — escala 1.05 no hover

### 6. Acessibilidade
- `prefers-reduced-motion` respeitado (CSS existente)
- Todos os elementos interativos têm estados de foco visíveis
- Contraste mínimo 4.5:1 mantido
- Navegação por teclado funcional

### ✅ Build Status
- TypeScript: ✅ zero erros
- Next.js build: ✅ sucesso (static prerender)

### ⚠️ AVOID
- Vibrant & block‑based + playful colors (contradicts Brutalism’s starkness).

### ✅ Pre‑Delivery Checklist
- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor‑pointer on all clickable elements
- [ ] Hover states with smooth transitions (150‑300 ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers‑reduced‑motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px