# Tauri Security Examples & CVEs

## CVE-2023-46115: Vite/Tauri Private Key Leakage
- **Description**: Environment variables prefixed with `TAURI_` are automatically exposed to the frontend. If private API keys are prefixed this way, they leak.
- **Fix**: Never use secret keys with the `TAURI_` prefix.

## CVE-2022-24713: Regexp parser ReDoS
- **Description**: Vulnerability in Rust's regex engine (not Tauri specific but applicable).
- **Fix**: Update `regex` crate to latest version.

## Path Traversal Example
- **Vulnerable**: `std::fs::read_to_string(format!("{}/{}", base, user_input))`
- **Secure**: Use `tauri::utils::path::safe_join` to prevent `..` escaping.

## IPC Origin Spoofing
- **Vulnerable**: Accepting messages from any URL.
- **Secure**: Check `window.url()` in the `#[command]` function.
