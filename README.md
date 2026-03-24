# Tauri + shadcn/ui + Tailwind CSS App

A modern desktop application built with Tauri v2, React, shadcn/ui, and Tailwind CSS.

## Tech Stack

- **Tauri v2** - Desktop app framework
- **React 18** - Frontend library
- **React Router v7** - Client-side routing
- **TypeScript** - Type safety
- **shadcn/ui** - UI components
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or [Node.js](https://nodejs.org/) 18+
- [Rust](https://rustup.rs/)

### Installation

```bash
# Install dependencies
bun install

# Start development
bun run tauri:dev

# Build for production
bun run tauri:build
```

## Project Structure

```text
src/
├── components/       # App components
├── layouts/          # Page layouts
├── pages/            # View pages
├── lib/              # Utility functions
├── App.tsx           # Router & Entry
└── index.css         # Global styles

src-tauri/            # Tauri backend
├── src/              # Rust code
├── capabilities/     # Permissions
├── Cargo.toml        # Rust deps
└── tauri.conf.json   # Tauri config
```

## Adding Components

```bash
# Add shadcn/ui components
bunx shadcn@latest add [component-name]
```

## License

UNLICENSED
