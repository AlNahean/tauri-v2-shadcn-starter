// GOLDEN STANDARD FOR SECURE IPC
#[tauri::command]
async fn read_user_file(window: tauri::Window, app: tauri::AppHandle, path: String) -> Result<String, String> {
    // 1. Origin Verification
    let url = window.url();
    if !url.as_str().starts_with("tauri://") {
        return Err("Unauthorized origin".into());
    }

    // 2. Path Containment (Prevent Path Traversal)
    let app_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let safe_path = tauri::utils::path::safe_join(&app_dir, &path)
        .map_err(|_| "Invalid path")?;

    // 3. Execution
    std::fs::read_to_string(safe_path).map_err(|e| e.to_string())
}
