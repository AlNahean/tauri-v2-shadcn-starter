# Tauri Threat Model (STRIDE)

Using the STRIDE methodology to identify potential threats to a Tauri application.

## Spoofing (S)
- **Threat**: Forged IPC messages from external web sources.
- **Mitigation**: Use `tauri://localhost` and origin validation in commands.

## Tampering (T)
- **Threat**: Modification of files in the application directory.
- **Mitigation**: Use hardened signatures and ASLR/DEP (default in Rust).

## Repudiation (R)
- **Threat**: Lack of logs for security-sensitive actions.
- **Mitigation**: Implement central logging for IPC calls.

## Information Disclosure (I)
- **Threat**: Key leakage in environment variables.
- **Mitigation**: Avoid public prefixes (like `TAURI_`) for private keys in `vite.config.ts`.

## Denial of Service (D)
- **Threat**: Overloading the Rust backend with expensive IPC calls.
- **Mitigation**: Rate limit command execution and use async tasks.

## Elevation of Privilege (E)
- **Threat**: Vulnerable `shell:allow-execute` patterns.
- **Mitigation**: Strictly define allowlists and validate all parameters.
