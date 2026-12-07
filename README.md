# Lion's Den Fight Club

Flagship 3D scroll-choreographed web experience for **Lion's Den Fight Club** — Next.js 15 App Router, Three.js, GSAP, Lenis, Tailwind CSS v4, and Zod.

## Highlights

- **Zoomed-In Roar Intro & Jaw Portal**: Custom shake-free `1280×720` roaring lion WebM (`public/media/lionsden-intro-custom.webm`) with an in-mouth `ENTER THE DEN` portal transition and `sessionStorage` skip for returning visitors.
- **Scroll-Choreographed 3D Bronze Lion**: Decoupled WebGL sculpted bronze lion (`src/components/LionStage3D.tsx`) with PBR `.webp` maps and `RoomEnvironment` reflections that locks to architectural section anchors and transforms across sections.
- **Custom Lion Claw Cursor**: High-DPI gold-and-iron cursor (`src/components/LionClawCursor.tsx`) for fine desktop pointers with interactive hover glow and click tilt.
- **Full Club Architecture**: 6 branches across Delhi NCR & Bengaluru, 10 programs modal, 8 active pro coach dossiers, filterable daily timetable, pricing matrix, beginner FAQ accordion, wayfinding telemetry rail, WhatsApp concierge, and live Trial Access Pass generator (`POST /api/trial-booking`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run typecheck
npm run build
npm run start
```

### Environment Variables (Optional)

| Variable | Description |
| --- | --- |
| `TRIAL_WEBHOOK_URL` | Optional webhook URL (Google Sheets Apps Script / Make.com / CRM) to forward validated Trial Access Pass leads in addition to local `data/trial-leads.jsonl` persistence. |
