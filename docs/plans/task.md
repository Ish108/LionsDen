# Master Execution Checklist (`docs/plans/task.md`)

- [x] **Stage 0.1:** Scaffold Next.js 15 + TypeScript + Tailwind v4 (`package.json`, `tsconfig.json`, `postcss.config.mjs`)
- [x] **Stage 0.2:** Copy `lion-intro.mp4` & 8 visual references (`design/references/ref-01..08.jpg`)
- [x] **Stage 0.3:** Download all 25 real Lion's Den images locally into `public/images/`
- [x] **Stage 0.4:** Extract closed + roaring lion frames from `lion-intro.mp4` & bake PBR alpha/depth/normal/roughness textures (`public/textures/`)
- [x] **Stage 1:** Author & lock `PRODUCT.md`, `DESIGN.md`, and `docs/plans/task.md`
- [x] **Stage 2.1:** Build `src/data/lionsden.ts` (100% authentic Lion's Den data)
- [x] **Stage 2.2:** Build `src/app/api/trial-booking/route.ts`, `next.config.ts` (hardened headers), `sitemap.ts`, `robots.ts`
- [x] **Stage 2.3:** Build `src/components/IntroPortal.tsx` (video roar + `"ENTER THE DEN"` inside mouth + fly-through zoom transition)
- [x] **Stage 2.4:** Build `src/components/LionStage3D.tsx` (Three.js PBR+wireframe-split+forge-glow+3D-octagon+chains+telemetry-radar synchronized with GSAP ScrollTrigger + Lenis across all 8 sections)
- [x] **Stage 2.5:** Build Navbar + all 8 architectural sections + modals + Footer (`src/components/...`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`)
- [x] **Stage 3 & 4:** Run `npx tsc --noEmit`, `npm run build`, and live Playwright MCP verification (`375px`, `768px`, `1440px`, every interactive element, empty/invalid/valid form submits, console/network errors, visual reference comparison)
