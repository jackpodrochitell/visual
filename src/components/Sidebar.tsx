import Logo from "./Logo";

export type PageKey = "home" | "versions" | "mods" | "settings" | "account";

interface NavEntry {
  key: PageKey;
  label: string;
  hint: string;
}

const NAV: ReadonlyArray<NavEntry> = [
  { key: "home", label: "Play", hint: "01" },
  { key: "versions", label: "Versions", hint: "02" },
  { key: "mods", label: "Mods", hint: "03" },
  { key: "settings", label: "Settings", hint: "04" },
  { key: "account", label: "Account", hint: "05" },
];

interface Props {
  current: PageKey;
  onNavigate: (page: PageKey) => void;
}

export default function Sidebar({ current, onNavigate }: Props) {
  return (
    <aside className="surface flex w-[220px] shrink-0 flex-col border-r">
      <div className="flex items-center gap-2 px-4 py-5">
        <Logo />
        <div className="leading-tight">
          <div className="font-mono text-[15px] font-bold tracking-wider">
            VISUAL
          </div>
          <div className="label-tag">launcher · v0.1</div>
        </div>
      </div>

      <div className="px-4 pb-2">
        <div className="hairline border-t" />
      </div>

      <nav className="flex flex-col gap-px py-2">
        {NAV.map((item) => (
          <button
            key={item.key}
            type="button"
            className="nav-item"
            data-active={current === item.key}
            onClick={() => onNavigate(item.key)}
          >
            <span className="text-fg-muted w-6 text-right text-[10px]">
              {item.hint}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4">
        <div className="surface-2 brutal-card !p-3">
          <div className="label-tag mb-1">build</div>
          <div className="font-mono text-xs">
            <span className="text-fg-dim">core </span>
            <span className="neon-text">0.1.0-mvp</span>
          </div>
          <div className="font-mono text-xs">
            <span className="text-fg-dim">channel </span>
            <span>nightly</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
