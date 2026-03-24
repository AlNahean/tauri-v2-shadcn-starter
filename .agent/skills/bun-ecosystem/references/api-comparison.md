| Feature | Legacy (Avoid) | Bun Native (Use) |
| :--- | :--- | :--- |
| **Server** | `express`, `fastify` | `Bun.serve()` |
| **Database** | `pg`, `postgres.js` | `Bun.sql` |
| **SQLite** | `better-sqlite3` | `import { Database } from "bun:sqlite"` |
| **Testing** | `vitest`, `jest` | `bun test` (import from `bun:test`) |
| **Shell** | `execa`, `child_process` | `Bun.$` |
| **Env Vars** | `dotenv` | Automatic (access via `process.env`) |
| **Bundling** | `vite`, `esbuild` | `Bun.build()` or `Bun.serve` HTML imports |
