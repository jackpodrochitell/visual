export default function StatusBar() {
  return (
    <footer className="surface-2 flex items-center justify-between border-t px-4 py-2 font-mono text-[10px] tracking-widest uppercase">
      <div className="flex items-center gap-3">
        <span className="status-dot" />
        <span className="text-fg-dim">backend</span>
        <span className="text-fg">offline</span>
        <span className="text-fg-muted">·</span>
        <span className="text-fg-dim">api</span>
        <span className="text-fg">stub</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-fg-muted">java</span>
        <span className="text-fg">auto</span>
        <span className="text-fg-muted">·</span>
        <span className="text-fg-muted">fabric</span>
        <span className="text-fg">—</span>
        <span className="text-fg-muted">·</span>
        <span className="neon-text">visual</span>
        <span className="text-fg-dim">v0.1.0</span>
      </div>
    </footer>
  );
}
