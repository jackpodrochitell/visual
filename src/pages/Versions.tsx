import { useEffect, useState } from "react";
import { listVersions, type VersionEntry } from "../lib/tauri";

export default function Versions() {
  const [versions, setVersions] = useState<VersionEntry[]>([]);
  const [filter, setFilter] = useState<"all" | "release" | "fabric">("all");

  useEffect(() => {
    listVersions().then(setVersions);
  }, []);

  const visible = versions.filter((v) => {
    if (filter === "all") return true;
    if (filter === "release") return v.channel === "release";
    return v.channel === filter;
  });

  return (
    <div className="flex h-full flex-col gap-5 px-8 py-7">
      <div>
        <div className="section-title">versions</div>
        <h1 className="mt-2 font-mono text-2xl font-bold tracking-wider">
          MINECRAFT JAVA
        </h1>
        <p className="text-fg-dim mt-1 text-sm">
          Список поддерживаемых версий приходит из бэкенда; здесь — статичный
          стаб. Каждая запись — это таргет с зафиксированным Java&nbsp;runtime и
          конкретной версией Fabric loader.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          all
        </FilterChip>
        <FilterChip
          active={filter === "fabric"}
          onClick={() => setFilter("fabric")}
        >
          fabric
        </FilterChip>
        <FilterChip
          active={filter === "release"}
          onClick={() => setFilter("release")}
        >
          release
        </FilterChip>
      </div>

      <div className="surface">
        <div className="grid grid-cols-[1.4fr_1.4fr_0.6fr_1fr_0.8fr] gap-3 border-b border-[var(--color-line)] px-4 py-2 font-mono text-[10px] tracking-widest uppercase text-[var(--color-fg-muted)]">
          <div>version</div>
          <div>loader</div>
          <div>java</div>
          <div>released</div>
          <div className="text-right">status</div>
        </div>

        <ul>
          {visible.map((v) => (
            <li
              key={v.id}
              className="hover:bg-bg-elev-2 grid grid-cols-[1.4fr_1.4fr_0.6fr_1fr_0.8fr] gap-3 border-b border-[var(--color-line)] px-4 py-3 font-mono text-sm last:border-b-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-base font-bold">{v.id}</span>
                {v.recommended && (
                  <span className="label-tag neon-text">recommended</span>
                )}
              </div>
              <div className="text-fg-dim">{v.loader}</div>
              <div>{v.java}</div>
              <div className="text-fg-dim">{v.released_at}</div>
              <div className="flex items-center justify-end gap-2">
                <span className="label-tag">{v.channel}</span>
                <button type="button" className="btn-ghost">
                  use
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={onClick}
      data-active={active}
      style={
        active
          ? {
              color: "var(--color-accent)",
              borderColor: "var(--color-accent)",
              background:
                "color-mix(in oklab, var(--color-accent) 10%, transparent)",
            }
          : undefined
      }
    >
      {children}
    </button>
  );
}
