import { useEffect, useState } from "react";
import {
  getSettings,
  saveSettings,
  type LauncherSettings,
} from "../lib/tauri";

export default function Settings() {
  const [s, setS] = useState<LauncherSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then(setS);
  }, []);

  if (!s) {
    return <div className="text-fg-dim p-8 font-mono text-sm">loading…</div>;
  }

  const patch = (p: Partial<LauncherSettings>) =>
    setS((cur) => (cur ? { ...cur, ...p } : cur));

  async function onSave() {
    if (!s) return;
    await saveSettings(s);
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  return (
    <div className="flex h-full flex-col gap-6 px-8 py-7">
      <div>
        <div className="section-title">settings</div>
        <h1 className="mt-2 font-mono text-2xl font-bold tracking-wider">
          LAUNCHER CONFIG
        </h1>
        <p className="text-fg-dim mt-1 text-sm">
          Все параметры персистятся через Tauri-команду <code>save_settings</code>.
          В заготовке вызов — no-op + лог в консоль.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="RAM (MB)" hint="макс. памяти, выделяемой JVM">
          <input
            type="number"
            min={1024}
            max={32768}
            step={512}
            value={s.ram_mb}
            onChange={(e) => patch({ ram_mb: Number(e.target.value) })}
            className="surface-2 w-full px-3 py-2 font-mono text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </Field>

        <Field label="Java path" hint="оставь пустым для авто-детекта">
          <input
            type="text"
            placeholder="/usr/lib/jvm/java-21-openjdk/bin/java"
            value={s.java_path ?? ""}
            onChange={(e) =>
              patch({ java_path: e.target.value === "" ? null : e.target.value })
            }
            className="surface-2 w-full px-3 py-2 font-mono text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </Field>

        <Field label="Game directory" hint=".visual инстансы будут сложены сюда">
          <input
            type="text"
            value={s.game_dir}
            onChange={(e) => patch({ game_dir: e.target.value })}
            className="surface-2 w-full px-3 py-2 font-mono text-sm focus:border-[var(--color-accent)] focus:outline-none"
          />
        </Field>

        <Field label="JVM args" hint="дополнительные флаги — на свой страх и риск">
          <input
            type="text"
            value={s.jvm_args}
            onChange={(e) => patch({ jvm_args: e.target.value })}
            className="surface-2 w-full px-3 py-2 font-mono text-xs focus:border-[var(--color-accent)] focus:outline-none"
          />
        </Field>

        <Toggle
          label="Close launcher on play"
          hint="спрятать окно лаунчера после запуска MC"
          on={s.close_on_launch}
          onChange={() => patch({ close_on_launch: !s.close_on_launch })}
        />

        <Toggle
          label="Show snapshots"
          hint="показывать нестабильные snapshot-версии в списке"
          on={s.show_snapshots}
          onChange={() => patch({ show_snapshots: !s.show_snapshots })}
        />
      </div>

      <div className="mt-auto flex items-center justify-end gap-4">
        {saved && (
          <span className="neon-text font-mono text-xs tracking-widest uppercase">
            ✓ saved
          </span>
        )}
        <button type="button" className="btn-cta" onClick={onSave}>
          save
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="surface p-4">
      <div className="label-tag">{label}</div>
      <div className="text-fg-muted mt-0.5 mb-2 text-[11px]">{hint}</div>
      {children}
    </div>
  );
}

function Toggle({
  label,
  hint,
  on,
  onChange,
}: {
  label: string;
  hint: string;
  on: boolean;
  onChange: () => void;
}) {
  return (
    <div className="surface flex items-center justify-between p-4">
      <div>
        <div className="label-tag">{label}</div>
        <div className="text-fg-muted mt-0.5 text-[11px]">{hint}</div>
      </div>
      <button
        type="button"
        aria-pressed={on}
        onClick={onChange}
        className="relative h-6 w-11 shrink-0"
        style={{
          background: on
            ? "color-mix(in oklab, var(--color-accent) 25%, transparent)"
            : "var(--color-bg-elev-2)",
          border: `1px solid ${on ? "var(--color-accent)" : "var(--color-line-bright)"}`,
        }}
      >
        <span
          className="absolute top-[2px] block h-[18px] w-[18px]"
          style={{
            left: on ? "calc(100% - 20px)" : "2px",
            background: on ? "var(--color-accent)" : "var(--color-fg-muted)",
            boxShadow: on ? "0 0 10px var(--color-accent)" : "none",
            transition: "left 140ms ease-out, background 120ms ease-out",
          }}
        />
      </button>
    </div>
  );
}
