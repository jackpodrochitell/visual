import { useEffect, useState } from "react";
import {
  launchMinecraft,
  listVersions,
  type VersionEntry,
} from "../lib/tauri";

type LaunchPhase = "idle" | "preparing" | "running" | "done" | "error";

export default function Home() {
  const [versions, setVersions] = useState<VersionEntry[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [phase, setPhase] = useState<LaunchPhase>("idle");
  const [log, setLog] = useState<string>("");

  useEffect(() => {
    listVersions().then((vs) => {
      setVersions(vs);
      const rec = vs.find((v) => v.recommended) ?? vs[0];
      if (rec) setSelected(rec.id);
    });
  }, []);

  async function onPlay() {
    if (!selected) return;
    setPhase("preparing");
    setLog((l) => l + `→ preparing ${selected}…\n`);
    // Simulated pipeline — in real launcher these stages are: verify assets,
    // download mods, validate java, build classpath, spawn JVM.
    await wait(450);
    setLog((l) => l + "  ↳ assets verified (stub)\n");
    await wait(350);
    setLog((l) => l + "  ↳ mods resolved (stub)\n");
    await wait(250);
    setPhase("running");
    setLog((l) => l + "  ↳ spawning jvm…\n");
    try {
      const res = await launchMinecraft(selected);
      setLog((l) => l + `✔ ${res}\n`);
      setPhase("done");
    } catch (e) {
      setLog((l) => l + `✘ ${String(e)}\n`);
      setPhase("error");
    }
  }

  const sel = versions.find((v) => v.id === selected);

  return (
    <div className="flex h-full flex-col gap-6 px-8 py-7">
      <div className="flex items-end justify-between">
        <div>
          <div className="section-title">launch · v.001</div>
          <h1 className="mt-2 font-mono text-3xl font-bold tracking-wider">
            READY <span className="neon-text">▮</span>
          </h1>
          <p className="text-fg-dim mt-1 max-w-prose text-sm">
            Заготовка лаунчера. Кнопка ниже не запускает Minecraft по-настоящему —
            она дёргает Tauri-команду&nbsp;
            <span className="text-fg font-mono">launch_minecraft</span>, которая
            пока возвращает заглушку. Здесь будут стадии загрузки ассетов,
            резолва модов и спавна JVM.
          </p>
        </div>
        <div className="text-right">
          <div className="label-tag">version</div>
          <div className="font-mono text-2xl font-bold">
            {sel?.id ?? "—"}
          </div>
          <div className="text-fg-dim font-mono text-[11px] tracking-wider uppercase">
            {sel?.loader ?? ""}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Stat label="ram" value="4 GB" hint="default" />
        <Stat label="java" value="auto" hint="bundled JRE" />
        <Stat label="mods" value="6" hint="bundled performance pack" />
      </div>

      <div className="brutal-card flex items-center justify-between gap-6">
        <div>
          <div className="label-tag">main action</div>
          <div className="mt-1 font-mono text-sm">
            <span className="text-fg-dim">target → </span>
            <span className="neon-text">{sel?.id ?? "no version"}</span>
          </div>
        </div>
        <button
          type="button"
          className="btn-cta"
          onClick={onPlay}
          disabled={!selected || phase === "preparing" || phase === "running"}
        >
          {phase === "preparing" || phase === "running"
            ? "launching…"
            : "▶ play"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Panel title="pipeline">
          <ol className="space-y-2 font-mono text-xs">
            <PipelineStep done={phase !== "idle"} label="resolve version" />
            <PipelineStep
              done={phase === "running" || phase === "done"}
              label="download assets & mods"
            />
            <PipelineStep
              done={phase === "running" || phase === "done"}
              label="build classpath"
            />
            <PipelineStep done={phase === "done"} label="spawn jvm" />
          </ol>
        </Panel>

        <Panel title="log">
          <pre className="text-fg-dim h-32 overflow-y-auto font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
            {log || "// no activity yet"}
          </pre>
        </Panel>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="surface px-4 py-3">
      <div className="label-tag">{label}</div>
      <div className="mt-1 font-mono text-xl">{value}</div>
      <div className="text-fg-muted mt-0.5 text-[11px]">{hint}</div>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="surface p-4">
      <div className="section-title mb-3">{title}</div>
      {children}
    </section>
  );
}

function PipelineStep({ done, label }: { done: boolean; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        className="inline-block h-2 w-2"
        style={{
          background: done ? "var(--color-accent)" : "var(--color-line-bright)",
          boxShadow: done ? "0 0 6px var(--color-accent)" : "none",
        }}
      />
      <span className={done ? "text-fg" : "text-fg-muted"}>{label}</span>
    </li>
  );
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
