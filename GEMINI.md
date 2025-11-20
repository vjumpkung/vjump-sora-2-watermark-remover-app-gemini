# Sora 2 Watermark Remover

## Commands
- **Dev Server**: `bun run dev`
- **Build**: `bun run build`
- **Start Production**: `bun run start`
- **Lint**: `bun run lint`

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Runtime**: Bun
- **Styling**: Tailwind CSS v4 + DaisyUI v5
- **State Management**: Zustand
- **HTTP Client**: Axios

## Architecture
- **Frontend**: `src/app` (Pages & API Routes)
- **State**: `src/store` (Zustand)
- **Services**: `src/services` (Axios instance)
- **Components**: `src/components` (UI)

## API Integration
- The app uses Next.js API routes (`/api/upload`, `/api/status`) as a proxy to the backend.
- Backend: `SoraWatermarkCleaner` (Python/FastAPI).
- Default Backend URL: `http://localhost:5344` (Configurable via `NEXT_PUBLIC_API_URL`).
