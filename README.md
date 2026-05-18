# ⚡ Fluxbase Landing Page

A premium, developer-focused, and highly interactive landing page for **Fluxbase**—the next-generation real-time backend platform built for instant deployments, zero-config reactive data propagation, and visual schema building.

---

## ✨ Features Highlighted

The Fluxbase Landing Page features a stunning, editorial dark-mode aesthetic with interactive, high-fidelity components showcasing the core features of the platform:

*   **📐 The Schema Builder**: Visual and code-based schema designer that automatically keeps your database schema and TypeScript types completely synchronized.
*   **📡 Reactive Data Topology**: Interactive visual representation of Fluxbase's real-time broadcast engine that propagates data changes to all clients (Web, Mobile, Edge, Agents) in **under 10ms** with zero WebSocket boilerplate or polling.
*   **🚀 Instant Deploy Pipeline**: Dynamic mockup of the git push-triggered atomic deployment pipeline, taking code and schema changes live globally in **under 2.8 seconds** with zero Docker or infra configurations.
*   **🌿 Layered Branch Environments**: An interactive preview of dev, staging, and production environments working in harmony with zero schema drift.
*   **🔌 Modern Integrations & Ecosystem**: Auto-scrolling logo marquee showing seamless integrations with Next.js, React Native, Bun, Vercel, Supabase, and more.
*   **💎 High-End Design Language**: Uses curated harmonious color palettes (deep purple, jade-teal, warning-amber), custom glassmorphic elements, modern Google Fonts, and micro-animations.

---

## 🛠️ Technology Stack

*   **Core**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool**: [Vite 8](https://vite.dev/)
*   **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

Ensure you have [Node.js](https://nodejs.org/) (v18+ recommended) or [Bun](https://bun.sh/) installed.

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/ahhrsya/fluxbase-landingpage.git
cd fluxbase-landingpage

# Install dependencies using Bun or npm
bun install
# or
npm install
```

### 2. Run the Development Server

```bash
bun dev
# or
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

### 3. Production Build & Preview

```bash
# Build the production bundle
bun run build
# or
npm run build

# Preview the built application locally
bun run preview
# or
npm run preview
```

### 4. Code Quality & Formatting

The codebase has **zero** compilation errors and has been completely checked against strict ESLint and TypeScript rules.

```bash
# Run lint check
bun run lint
# or
npm run lint
```

---

## 📁 Repository Structure

```text
├── src/
│   ├── assets/          # Static assets (images, logos, etc.)
│   ├── components/      # Modular, highly interactive UI components
│   │   ├── BentoFeatures.tsx      # Core 2x2 Bento grid showcase
│   │   ├── CodeSection.tsx        # High-fidelity code editor preview
│   │   ├── CTAFooter.tsx          # Premium call-to-action & footers
│   │   ├── DeploySection.tsx      # Deploy pipeline interactive mockup
│   │   ├── FeaturesGrid.tsx       # Detailed feature benefits layout
│   │   ├── HeroSection.tsx        # Captivating hero section with modern styling
│   │   ├── IntegrationsSection.tsx# Interactive integrations grid
│   │   ├── LogoMarquee.tsx        # Smooth auto-scrolling client marquee
│   │   ├── Navbar.tsx             # Floating glassmorphic navigation
│   │   ├── PricingSection.tsx     # Tiered developer pricing plans
│   │   ├── ProblemSolution.tsx    # Impactful narrative section
│   │   ├── ReactiveSection.tsx    # Live real-time database visualization
│   │   ├── SchemaSection.tsx      # Interactive visual schema modeler
│   │   └── Testimonials.tsx       # Custom social proof showcase
│   ├── App.tsx          # Main entry layout
│   ├── main.tsx         # DOM entry point
│   ├── index.css        # Core styling, fonts, and Tailwind setup
│   └── App.css          # Shared utility styles
├── index.html           # Document structure
├── vite.config.ts       # Vite bundler configurations
└── tsconfig.json        # TypeScript configuration settings
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
