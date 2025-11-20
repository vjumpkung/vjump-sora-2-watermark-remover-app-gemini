# Sora 2 Watermark Remover

A modern, premium web application to remove watermarks from Sora 2 videos. Built with Next.js 16, Bun, and Tailwind CSS.

## Features

- **Drag & Drop Upload**: Easy video upload interface.
- **Real-time Progress**: Visual progress bar with polling.
- **Instant Preview**: Watch the cleaned video immediately.
- **Secure & Fast**: Proxied API requests to avoid CORS issues.
- **Premium UI**: Glassmorphism design with smooth animations.

## Tech Stack

- **Runtime**: [Bun](https://bun.sh)
- **Framework**: [Next.js 16](https://nextjs.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) + [DaisyUI](https://daisyui.com)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)

## Getting Started

### Prerequisites

1.  **Backend**: Ensure the [SoraWatermarkCleaner](https://github.com/linkedlist771/SoraWatermarkCleaner) backend is running.
    - Default: `http://localhost:5344`
2.  **Runtime**: Install Bun.

### Installation

1.  Install dependencies:
    ```bash
    bun install
    ```

2.  (Optional) Configure Backend URL:
    Create a `.env.local` file:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5344
    ```

3.  Run the development server:
    ```bash
    bun run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/api`: Internal API routes to proxy requests to the backend.
- `src/components`: Reusable UI components (`UploadSection`, `ProcessingView`, `ResultView`).
- `src/store`: Global state management.
- `src/services`: API client configuration.
