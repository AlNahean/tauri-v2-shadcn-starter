---
name: bun-ecosystem
description: Use this skill for any JavaScript/TypeScript development. It enforces Bun as the runtime, package manager, test runner, and bundler, replacing Node.js, npm, Vite, and common middleware like Express or dotenv.
---

# Bun Ecosystem Skill

## Goal
To maintain a high-performance, single-binary workflow by utilizing Bun's built-in APIs and avoiding external dependencies (Vite, Express, dotenv, pg, vitest).

## Instructions
1. **Command Redirection**: Always use Bun commands:
   - `bun install` (Never npm/pnpm/yarn)
   - `bun test` (Never vitest/jest)
   - `bun run <script>`
   - `bun --hot <file>` for development.
2. **Built-in API Enforcement**: 
   - Replace `express` with `Bun.serve()`.
   - Replace `dotenv` with Bun's native `.env` loading.
   - Replace `better-sqlite3` with `bun:sqlite`.
   - Replace `pg`/`postgres.js` with `Bun.sql`.
   - Replace `execa`/`shelljs` with `Bun.$`.
3. **Frontend Architecture**: 
   - **DO NOT USE VITE.** 
   - Use Bun’s native bundler via HTML imports. 
   - Point `Bun.serve()` routes directly to `.html` files.
   - Let Bun handle `.tsx` and `.css` transpilation automatically via `<script type="module">` in the HTML.
4. **Environment Check**: If a `package.json` exists, suggest converting `scripts` to Bun equivalents.

## Constraints
- **NO VITE**: If the user asks for a frontend, provide a `Bun.serve` + `index.html` structure.
- **NO NODE_MODULES BLOAT**: Use built-in APIs before suggesting external libraries.
