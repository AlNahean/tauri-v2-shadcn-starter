---
name: tauri-security-expert
description: Use this skill when the user wants to audit a Tauri application, secure IPC commands, configure CSPs, prevent path traversal, or implement secure auto-updates.
---

# Tauri Security Expert Skill

## Goal
To guide the developer in building "Secure by Default" Tauri applications by enforcing the Principle of Least Privilege and preventing common CVEs.

## Instructions
1. **Initial Assessment**: When asked to check a project, always start by reading `src-tauri/tauri.conf.json` and any files in `src-tauri/capabilities/`.
2. **Deep Knowledge Retrieval**: 
   - For specific vulnerability fixes (CVEs), refer to `references/security-examples.md`.
   - For architectural threat modeling, consult `references/threat-model.md`.
   - For complex plugin or multi-window security, use `references/advanced-patterns.md`.
3. **Validation**: 
   - Every IPC command (annotated with `#[command]`) MUST be checked for input validation and origin verification.
   - Use the code patterns in `examples/secure_ipc.rs` as a "Golden Standard."
4. **Automated Audit**: If the user requests a scan, execute the local audit script:
   `python scripts/audit_tauri_app.py`

## Constraints
- **NEVER** suggest enabling `dangerousRemoteDomainIpcAccess` without a high-severity warning.
- **NEVER** allow shell execution (`shell:allow-execute`) without a strict, validated allowlist.
- **ALWAYS** check for `TAURI_` variables in `vite.config.ts` to prevent key leakage (CVE-2023-46115).
