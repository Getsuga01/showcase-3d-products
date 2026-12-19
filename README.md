# Aura — Interactive 3D Product Showcase

> Production-ready 3D product visualization platform with real-time customization, AR preview, and seamless e-commerce integration.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r171-black?logo=three.js)](https://threejs.org/)
[![React Three Fiber](https://img.shields.io/badge/R3F-8.17-orange?logo=react)](https://docs.pmnd.rs/react-three-fiber)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-green?logo=greensock)](https://greensock.com/gsap/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma)](https://prisma.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

### 🎯 Core 3D Experience
- **Real-time PBR Rendering** — Physically-based materials with dynamic lighting, shadows, and reflections
- **Instant Material Switching** — Change colors, finishes, textures in <50ms with GPU-accelerated streaming
- **Multiple View Modes** — Orbit controls, presentation mode, scroll-triggered animations
- **Exploded Views** — Animated component breakdown with interactive hotspots
- **AR & WebXR Ready** — One-click AR preview on iOS/Android, VR headset support

### 🛍️ E-commerce Integration
- **Full Cart & Checkout** — Persistent cart, variant selection, quantity management
- **Real-time Inventory** — Stock levels, low-stock alerts, backorder handling
- **Multi-currency** — Localized pricing, tax calculation, shipping estimates
- **Order Management** — Order history, tracking, returns, invoices

### 🎨 Design System
- **Custom Design Tokens** — Not shadcn defaults. Unique color system, typography scale, spacing, shadows
- **Dark/Light Mode** — System-aware with manual toggle, persisted preference
- **Reduced Motion** — Respects `prefers-reduced-motion` for accessibility
- **Fluid Typography** — `clamp()` based responsive scaling

### ⚡ Performance
- **Progressive Model Loading** — LOD meshes, texture streaming, mesh compression (Draco)
- **Edge Caching** — GLTF/GLB served via CDN with Brotli compression
- **60fps Target** — Optimized render loop, frustum culling, instanced meshes
- **Bundle Analysis** — Code splitting, tree shaking, dynamic imports

### 🔐 Production Ready
- **Authentication** — NextAuth v5 with credentials, GitHub, Google OAuth
- **Database** — PostgreSQL with Prisma ORM, type-safe queries
- **Role-based Access** — User/Admin roles, protected routes
- **Audit Logging** — Model access, configuration changes, exports

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ (or use Docker)
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Getsuga01/showcase-3d-products.git
cd showcase-3d-products

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values

# Set up database
pnpm db:generate
pnpm db:push
pnpm db:seed

# Start development server
pnpm dev
```

Visit `http://localhost:3000`

### Docker Development

```bash
# Start PostgreSQL
docker compose up -d db

# Run migrations
pnpm db:push

# Start dev server
pnpm dev
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (signin, signup)
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── api/               # API routes
│   ├── demo/              # 3D viewer demo page
│   ├── globals.css        # Global styles + design tokens
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Base UI components (Button, Card, etc.)
│   ├── product/           # Product-specific components
│   │   └── ProductViewer3D.tsx  # Core 3D viewer
│   ├── hero.tsx           # Landing hero section
│   ├── product-grid.tsx   # Product showcase grid
│   ├── features.tsx       # Features section
│   ├── cta.tsx            # Call-to-action
│   ├── footer.tsx         # Site footer
│   ├── providers.tsx      # Context providers
│   └── lenis-provider.tsx # Smooth scroll provider
├── lib/
│   ├── auth.ts            # NextAuth configuration
│   ├── db.ts              # Prisma client
│   └── utils.ts           # Utility functions
└── types/                 # TypeScript types
```

## 🎮 3D Viewer API

```tsx
import { ProductViewer3D } from '@/components/product/ProductViewer3D';

<ProductViewer3D
  modelUrl="/models/product.glb"
  posterUrl="/images/poster.jpg"
  productName="Product Name"
  price={299}
  currency="USD"
  colors={[
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#FFFFFF" },
  ]}
  initialColor={0}
  autoRotate={true}
  enableScrollControls={true}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelUrl` | `string` | required | Path to GLTF/GLB model |
| `posterUrl` | `string` | - | Poster image during load |
| `productName` | `string` | required | Display name |
| `price` | `number` | required | Product price |
| `currency` | `string` | `"USD"` | ISO 4217 currency code |
| `colors` | `ColorOption[]` | required | Available color variants |
| `initialColor` | `number` | `0` | Default color index |
| `autoRotate` | `boolean` | `true` | Auto-rotate when idle |
| `enableScrollControls` | `boolean` | `true` | Scroll-triggered rotation |

## 🎨 Customization

### Design Tokens
Edit `src/app/globals.css` CSS custom properties:

```css
:root {
  --primary: 265 85% 65%;
  --accent: 195 95% 55%;
  --background: 220 15% 4%;
  --surface: 220 12% 6%;
  /* ... */
}
```

### Typography
Configure in `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ['var(--font-sans)', 'system-ui'],
  display: ['var(--font-display)', 'system-ui'],
  mono: ['var(--font-mono)', 'monospace'],
}
```

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables (Production)
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="..."
GITHUB_ID="..."
GITHUB_SECRET="..."
GOOGLE_ID="..."
GOOGLE_SECRET="..."
```

### Docker Production

```dockerfile
# Build
docker build -t aura-showcase .

# Run
docker run -p 3000:3000 --env-file .env.production aura-showcase
```

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Type checking
pnpm typecheck

# Linting
pnpm lint
```

## 📚 Documentation

- [Getting Started](/docs/getting-started)
- [3D Viewer API](/docs/viewer-api)
- [Model Preparation](/docs/model-prep)
- [Deployment Guide](/docs/deployment)
- [Customization](/docs/customization)
- [Performance Tuning](/docs/performance)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — React renderer for Three.js
- [Drei](https://github.com/pmndrs/drei) — Useful helpers for R3F
- [GSAP](https://greensock.com/gsap/) — Professional animation library
- [Lenis](https://lenis.studiofreight.com/) — Smooth scroll library
- [shadcn/ui](https://ui.shadcn.com/) — Component patterns (adapted)
- [Aceternity UI](https://ui.aceternity.com/) — Animation inspiration

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/Getsuga01/showcase-3d-products/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Getsuga01/showcase-3d-products/discussions)
- **Discord**: [Join Community](https://discord.gg/example)
- **Email**: hello@aura.showcase

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/Getsuga01">Getsuga01</a>
</p>