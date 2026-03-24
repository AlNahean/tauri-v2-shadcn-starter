# Advanced Security Patterns

## Multi-Window Security
- Each window should have its own capability set.
- Avoid sharing sensitive permissions across windows if not needed.

## Plugin Security
- Verify internal plugin messages.
- Use explicit scopes for filesystem/network plugins.

## Secure Auto-Update
- Always sign your signatures.
- Use HTTPS for the update server.
- Verify the public key in `tauri.conf.json`.

## CSP (Content Security Policy)
- Default: `default-src 'self';`
- Avoid `unsafe-inline` whenever possible.
- Use hashes or nonces for scripts.
