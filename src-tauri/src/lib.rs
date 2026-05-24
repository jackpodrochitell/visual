//! Tauri command surface for the Visual launcher.
//!
//! Everything here is a deliberate stub — the goal of this MVP scaffold is to
//! wire the UI to a real Rust core so we can incrementally replace each command
//! with the real implementation (asset verification, JVM bootstrapping, OAuth,
//! etc.) without rewriting the frontend.

use serde::{Deserialize, Serialize};

mod commands;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Channel {
    Release,
    Snapshot,
    Fabric,
    Modded,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VersionEntry {
    pub id: String,
    pub channel: Channel,
    pub loader: String,
    pub java: u32,
    pub released_at: String,
    pub recommended: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ModCategory {
    Performance,
    Visual,
    Qol,
    Core,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ModSource {
    Bundled,
    User,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ModEntry {
    pub slug: String,
    pub name: String,
    pub category: ModCategory,
    pub version: String,
    pub enabled: bool,
    pub source: ModSource,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LauncherSettings {
    pub ram_mb: u32,
    pub java_path: Option<String>,
    pub game_dir: String,
    pub close_on_launch: bool,
    pub show_snapshots: bool,
    pub jvm_args: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AccountKind {
    Microsoft,
    Offline,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AccountInfo {
    pub signed_in: bool,
    pub username: Option<String>,
    pub uuid: Option<String>,
    pub kind: Option<AccountKind>,
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            commands::list_versions,
            commands::list_mods,
            commands::get_settings,
            commands::save_settings,
            commands::get_account,
            commands::launch_minecraft,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
