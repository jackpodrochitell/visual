/**
 * Thin wrapper around `@tauri-apps/api/core` invoke().
 *
 * Tauri commands are defined in `src-tauri/src/lib.rs`. They are currently
 * stubs — they return canned data or no-ops so the UI can be wired end-to-end
 * before any real Minecraft / backend logic is implemented.
 *
 * Outside of a Tauri runtime (e.g. running `vite` directly in a browser for UI
 * iteration) `window.__TAURI_INTERNALS__` is not present; we fall back to the
 * same canned data so the dev experience does not crash.
 */
import { invoke } from "@tauri-apps/api/core";

export type Channel = "release" | "snapshot" | "fabric" | "modded";

export interface VersionEntry {
  id: string;
  channel: Channel;
  loader: string;
  java: number;
  released_at: string;
  recommended: boolean;
}

export interface ModEntry {
  slug: string;
  name: string;
  category: "performance" | "visual" | "qol" | "core";
  version: string;
  enabled: boolean;
  source: "bundled" | "user";
}

export interface LauncherSettings {
  ram_mb: number;
  java_path: string | null;
  game_dir: string;
  close_on_launch: boolean;
  show_snapshots: boolean;
  jvm_args: string;
}

export interface AccountInfo {
  signed_in: boolean;
  username: string | null;
  uuid: string | null;
  kind: "microsoft" | "offline" | null;
}

/** Detect whether we are running inside a Tauri window. */
function isTauri(): boolean {
  return (
    typeof window !== "undefined" &&
    "__TAURI_INTERNALS__" in (window as unknown as Record<string, unknown>)
  );
}

const FALLBACK_VERSIONS: VersionEntry[] = [
  {
    id: "1.21.4",
    channel: "fabric",
    loader: "fabric 0.16.9",
    java: 21,
    released_at: "2024-12-03",
    recommended: true,
  },
  {
    id: "1.21.1",
    channel: "fabric",
    loader: "fabric 0.16.5",
    java: 21,
    released_at: "2024-08-08",
    recommended: false,
  },
  {
    id: "1.20.4",
    channel: "fabric",
    loader: "fabric 0.15.11",
    java: 17,
    released_at: "2023-12-07",
    recommended: false,
  },
  {
    id: "1.20.1",
    channel: "fabric",
    loader: "fabric 0.15.11",
    java: 17,
    released_at: "2023-06-12",
    recommended: false,
  },
];

const FALLBACK_MODS: ModEntry[] = [
  { slug: "sodium", name: "Sodium", category: "performance", version: "0.6.3", enabled: true, source: "bundled" },
  { slug: "lithium", name: "Lithium", category: "performance", version: "0.13.0", enabled: true, source: "bundled" },
  { slug: "starlight", name: "Starlight", category: "performance", version: "1.1.2", enabled: true, source: "bundled" },
  { slug: "iris", name: "Iris Shaders", category: "visual", version: "1.8.1", enabled: false, source: "bundled" },
  { slug: "modmenu", name: "Mod Menu", category: "qol", version: "12.0.0", enabled: true, source: "bundled" },
  { slug: "visual-core", name: "Visual Core", category: "core", version: "0.1.0", enabled: true, source: "bundled" },
];

const FALLBACK_SETTINGS: LauncherSettings = {
  ram_mb: 4096,
  java_path: null,
  game_dir: "~/.visual/instances/default",
  close_on_launch: false,
  show_snapshots: false,
  jvm_args: "-XX:+UnlockExperimentalVMOptions -XX:+UseG1GC -XX:G1NewSizePercent=20",
};

const FALLBACK_ACCOUNT: AccountInfo = {
  signed_in: false,
  username: null,
  uuid: null,
  kind: null,
};

export async function listVersions(): Promise<VersionEntry[]> {
  if (!isTauri()) return FALLBACK_VERSIONS;
  return invoke<VersionEntry[]>("list_versions");
}

export async function listMods(): Promise<ModEntry[]> {
  if (!isTauri()) return FALLBACK_MODS;
  return invoke<ModEntry[]>("list_mods");
}

export async function getSettings(): Promise<LauncherSettings> {
  if (!isTauri()) return FALLBACK_SETTINGS;
  return invoke<LauncherSettings>("get_settings");
}

export async function saveSettings(s: LauncherSettings): Promise<void> {
  if (!isTauri()) {
    console.info("[stub] saveSettings", s);
    return;
  }
  await invoke("save_settings", { settings: s });
}

export async function getAccount(): Promise<AccountInfo> {
  if (!isTauri()) return FALLBACK_ACCOUNT;
  return invoke<AccountInfo>("get_account");
}

export async function launchMinecraft(versionId: string): Promise<string> {
  if (!isTauri()) {
    console.info("[stub] launchMinecraft", versionId);
    return `[stub] would launch Minecraft ${versionId}`;
  }
  return invoke<string>("launch_minecraft", { versionId });
}
