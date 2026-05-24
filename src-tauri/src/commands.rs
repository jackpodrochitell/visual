//! Tauri command stubs.
//!
//! Each function below mirrors a method in `src/lib/tauri.ts` on the frontend.
//! Replace the canned return values with real logic when wiring up the real
//! Minecraft launching pipeline.

use crate::{
    AccountInfo, AccountKind, Channel, LauncherSettings, ModCategory, ModEntry, ModSource,
    VersionEntry,
};

#[tauri::command]
pub fn list_versions() -> Vec<VersionEntry> {
    vec![
        VersionEntry {
            id: "1.21.4".into(),
            channel: Channel::Fabric,
            loader: "fabric 0.16.9".into(),
            java: 21,
            released_at: "2024-12-03".into(),
            recommended: true,
        },
        VersionEntry {
            id: "1.21.1".into(),
            channel: Channel::Fabric,
            loader: "fabric 0.16.5".into(),
            java: 21,
            released_at: "2024-08-08".into(),
            recommended: false,
        },
        VersionEntry {
            id: "1.20.4".into(),
            channel: Channel::Fabric,
            loader: "fabric 0.15.11".into(),
            java: 17,
            released_at: "2023-12-07".into(),
            recommended: false,
        },
        VersionEntry {
            id: "1.20.1".into(),
            channel: Channel::Fabric,
            loader: "fabric 0.15.11".into(),
            java: 17,
            released_at: "2023-06-12".into(),
            recommended: false,
        },
    ]
}

#[tauri::command]
pub fn list_mods() -> Vec<ModEntry> {
    let bundle =
        |slug: &str, name: &str, cat: ModCategory, version: &str, enabled: bool| ModEntry {
            slug: slug.into(),
            name: name.into(),
            category: cat,
            version: version.into(),
            enabled,
            source: ModSource::Bundled,
        };
    vec![
        bundle("sodium", "Sodium", ModCategory::Performance, "0.6.3", true),
        bundle(
            "lithium",
            "Lithium",
            ModCategory::Performance,
            "0.13.0",
            true,
        ),
        bundle(
            "starlight",
            "Starlight",
            ModCategory::Performance,
            "1.1.2",
            true,
        ),
        bundle("iris", "Iris Shaders", ModCategory::Visual, "1.8.1", false),
        bundle("modmenu", "Mod Menu", ModCategory::Qol, "12.0.0", true),
        bundle(
            "visual-core",
            "Visual Core",
            ModCategory::Core,
            "0.1.0",
            true,
        ),
    ]
}

#[tauri::command]
pub fn get_settings() -> LauncherSettings {
    LauncherSettings {
        ram_mb: 4096,
        java_path: None,
        game_dir: "~/.visual/instances/default".into(),
        close_on_launch: false,
        show_snapshots: false,
        jvm_args: "-XX:+UnlockExperimentalVMOptions -XX:+UseG1GC -XX:G1NewSizePercent=20".into(),
    }
}

#[tauri::command]
pub fn save_settings(settings: LauncherSettings) -> Result<(), String> {
    // Stub — real implementation will persist to %APPDATA%/visual/config.toml
    // (or XDG-equivalent) atomically. For now we just log so the dev can see
    // the round-trip from the frontend in the console.
    eprintln!("[stub] save_settings: {settings:?}");
    Ok(())
}

#[tauri::command]
pub fn get_account() -> AccountInfo {
    let _ = AccountKind::Microsoft; // exercise the variant so dead_code stays quiet
    AccountInfo {
        signed_in: false,
        username: None,
        uuid: None,
        kind: None,
    }
}

#[tauri::command]
pub fn launch_minecraft(version_id: String) -> Result<String, String> {
    // Stub — real implementation will:
    //   1. resolve version + java requirements from manifest
    //   2. download / verify assets and libs
    //   3. resolve mods and copy them into the per-instance mods/ dir
    //   4. spawn java with the computed classpath + JVM args
    //   5. attach a child-process supervisor for log streaming
    eprintln!("[stub] launch_minecraft: {version_id}");
    Ok(format!(
        "[stub] would launch Minecraft {version_id} via bundled fabric loader"
    ))
}
