// VULNERABLE IPC (ANTI-PATTERN)
#[tauri::command]
fn insecure_read(user_path: String) -> String {
    // 🚩 FLAG: No origin verification
    // 🚩 FLAG: Path traversal allowed
    // 🚩 FLAG: Blocking I/O in the main thread
    std::fs::read_to_string(user_path).unwrap_or_else(|_| "Error".into())
}
