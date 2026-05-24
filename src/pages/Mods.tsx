import { useEffect, useState } from "react";
import { listMods, type ModEntry } from "../lib/tauri";

export default function Mods() {
  const [mods, setMods] = useState<ModEntry[]>([]);

  useEffect(() => {
    listMods().then(setMods);
  }, []);

  const toggle = (slug: string) =>
    setMods((ms) =>
      ms.map((m) => (m.slug === slug ? { ...m, enabled: !m.enabled } : m)),
    );

  return (
    <div className="flex h-full flex-col gap-5 px-8 py-7">
      <div>
        <div className="section-title">mods</div>
        <h1 className="mt-2 font-mono text-2xl font-bold tracking-wider">
          BUNDLED PERFORMANCE PACK
        </h1>
        <p className="text-fg-dim mt-1 text-sm">
          Лаунчер из коробки бандлит набор open-source модов для оптимизации
          (Sodium, Lithium, Starlight) и наш визуальный мод <code>Visual Core</code>.
          Тоглы пока чисто локальные — реальное применение будет через
          per-version manifest.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {mods.map((m) => (
          <div
            key={m.slug}
            className="brutal-card flex items-start justify-between gap-4"
          >
            <div>
              <div className="label-tag">{m.category}</div>
              <div className="mt-1 font-mono text-base font-bold">
                {m.name}{" "}
                <span className="text-fg-muted text-[11px]">v{m.version}</span>
              </div>
              <div className="text-fg-dim mt-1 text-xs">
                {DESCRIPTIONS[m.slug] ?? "—"}
              </div>
            </div>
            <Switch on={m.enabled} onChange={() => toggle(m.slug)} />
          </div>
        ))}
      </div>
    </div>
  );
}

const DESCRIPTIONS: Record<string, string> = {
  sodium: "Полный rewrite ванильного рендера. +200% FPS на слабых ноутбуках.",
  lithium: "Оптимизация tick loop и физики, без изменения геймплея.",
  starlight: "Замена движка освещения. Чанки прогружаются в 10x быстрее.",
  iris: "Поддержка шейдеров для Sodium. Выключен по умолчанию.",
  modmenu: "Стандартное Fabric-меню для управления модами.",
  "visual-core": "Наш мод. Кастомное меню, косметика, премиум-кейпы.",
};

function Switch({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={on}
      className="relative h-6 w-11 shrink-0"
      style={{
        background: on
          ? "color-mix(in oklab, var(--color-accent) 25%, transparent)"
          : "var(--color-bg-elev-2)",
        border: `1px solid ${on ? "var(--color-accent)" : "var(--color-line-bright)"}`,
        transition: "background 120ms ease-out, border-color 120ms ease-out",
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
  );
}
