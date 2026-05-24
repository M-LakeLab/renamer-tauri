use walkdir::WalkDir;
use serde::{Serialize, Deserialize};

use std::fs;
use std::path::{Path, PathBuf};

use tauri_plugin_opener;
use tauri_plugin_dialog;

use tauri::async_runtime::Mutex;


struct AppState {
    rename_lock: Mutex<()>,
}

// ---------------------------
// File 情報
// ---------------------------
#[derive(Serialize)]
struct FileItem {
    name: String,
    path: String,
}

// ---------------------------
// Rename 設定 (JSから受け取る)
// ---------------------------
#[derive(Deserialize)]
pub struct RenameConfig {
    pub prefix: String,
    pub suffix: String,
    pub start: usize,
    pub digits: usize,
}

// ---------------------------
// JS から呼ばれる list_files
// ---------------------------
#[tauri::command]
fn list_files(dir: String) -> Result<Vec<FileItem>, String> {
    let path = PathBuf::from(&dir);
    let mut files = vec![];

    for entry in WalkDir::new(&path).min_depth(1).max_depth(1) {
        let entry = entry.map_err(|e| e.to_string())?;
        let p = entry.path();

        if p.is_file() {
            files.push(FileItem {
                name: entry.file_name().to_string_lossy().to_string(),
                path: p.display().to_string(),
            });
        }
    }
    files.sort_by(|a, b| a.name.cmp(&b.name));

    Ok(files)
}

// ---------------------------
// 内部用ファイル取得（PathBufで扱う）
// ---------------------------
fn list_files_internal(dir: &Path) -> Result<Vec<PathBuf>, String> {
    let mut files = vec![];

    for entry in WalkDir::new(dir).min_depth(1).max_depth(1) {
        let entry = entry.map_err(|e| e.to_string())?;
        let p = entry.path().to_path_buf();

        if p.is_file() {
            files.push(p);
        }
    }

    Ok(files)
}

// ---------------------------
// rename_files 本体
// ---------------------------
#[tauri::command]
async fn rename_files(
    dir: String,
    config: RenameConfig,
    state: tauri::State<'_, AppState>
) -> Result<(), String> {

    let _lock = state.rename_lock.lock().await;

    let path = PathBuf::from(dir);

    // 【重要】ここで sort() しないとリネーム順序がバラバラになります（前回の修正）
    let mut files = list_files_internal(&path)?;
    files.sort();

    // Step1: 一時名にリネームしつつ、元の拡張子を覚える
    // (一時ファイルのパス, 元の拡張子) のペアを保存する
    let mut temp_items: Vec<(PathBuf, String)> = Vec::new();

    for (i, old_path) in files.iter().enumerate() {
        // 1. 先に元の拡張子を取得して確保しておく
        let original_ext = old_path
            .extension()
            .and_then(|s| s.to_str())
            .unwrap_or("")
            .to_string();

        // 2. 一時ファイル名を作成
        let temp_name = format!("__tmp_rename_{:08}.tmp", i);
        let temp_path = old_path.with_file_name(&temp_name);

        // 3. リネーム実行
        fs::rename(old_path, &temp_path)
            .map_err(|e| e.to_string())?;

        // 4. パスと「元の拡張子」をセットで保存
        temp_items.push((temp_path, original_ext));
    }

    // Step2: 一時名 → 最終名にリネーム（元の拡張子を使用）
    for (i, (temp_path, original_ext)) in temp_items.into_iter().enumerate() {

        // 連番の生成
        let num = format!("{:0width$}", config.start + i, width = config.digits);

        // 新しいファイル名の作成
        // 拡張子がある場合とない場合で分岐してドットの重複を防ぐ
        let new_name = if original_ext.is_empty() {
            format!("{}{}{}", config.prefix, num, config.suffix)
        } else {
            format!("{}{}{}.{}", config.prefix, num, config.suffix, original_ext)
        };

        let new_path = temp_path.with_file_name(new_name);

        fs::rename(&temp_path, &new_path)
            .map_err(|e| e.to_string())?;
    }

    Ok(())
}


// ---------------------------
// Tauri run
// ---------------------------
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()

        .manage(AppState {
            rename_lock: Mutex::new(()),
        })
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            list_files,
            rename_files
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
