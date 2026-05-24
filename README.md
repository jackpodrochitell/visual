# Visual

> Кросс-платформенный лаунчер Minecraft Java с кастомным in-game визуальным модом.
> Этот репозиторий — **MVP-заготовка лаунчера**: Tauri 2 (Rust) + React + Vite + TypeScript + Tailwind v4.

Бэкендной части (Go-сервиса), in-game Fabric-мода, платежей и игровой экономики здесь пока нет — только оболочка лаунчера и Rust-команды-заглушки, на которые UI уже подписан.

## Стек

| Слой | Технология |
| --- | --- |
| Desktop shell | Tauri 2 (Rust core, нативный WebView) |
| UI | React 18 + TypeScript + Vite 6 |
| Styling | Tailwind v4 + собственные дизайн-токены (не shadcn) |
| Шрифты | JetBrains Mono / Inter (системные fallback) |

Стиль — **dark / cyberpunk / brutalist**: жёсткие углы, неоновый акцент (`#a8ff35`), мелкая сетка фона, мономо в UI.

## Структура

```
visual/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── src/                     ← React app
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css            ← дизайн-токены + базовые классы
│   ├── components/          ← Sidebar, Logo, StatusBar
│   ├── pages/               ← Home / Versions / Mods / Settings / Account
│   └── lib/tauri.ts         ← тонкая обёртка над invoke() + fallback-данные
└── src-tauri/               ← Rust core
    ├── Cargo.toml
    ├── tauri.conf.json
    ├── capabilities/
    ├── icons/
    └── src/
        ├── main.rs
        ├── lib.rs
        └── commands.rs      ← Tauri command stubs
```

## Tauri commands (stubs)

Все реализованы в `src-tauri/src/commands.rs` и продублированы в `src/lib/tauri.ts`:

| Command | Назначение |
| --- | --- |
| `list_versions` | вернуть список поддерживаемых версий Minecraft + Fabric loader |
| `list_mods` | вернуть бандл-сборку модов (Sodium / Lithium / Starlight / Visual Core) |
| `get_settings` / `save_settings` | загрузить / сохранить конфиг лаунчера (RAM, Java path, JVM args) |
| `get_account` | вернуть текущий MC-аккаунт (заглушка — без OAuth) |
| `launch_minecraft` | сейчас просто логирует запрос; здесь будет вся пайплайн-логика |

Вне Tauri-runtime (например, `pnpm dev` для итерации UI в обычном Chrome) обёртка автоматически отдаёт те же canned-данные, чтобы не падать.

## Запуск

### Требования

- **Node.js 20+**, pnpm 9+
- **Rust 1.77+** (`rustup default stable`)
- Linux: `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`, `libxdo-dev`, `libssl-dev`, `build-essential`, `pkg-config`
- macOS: Xcode Command Line Tools
- Windows: WebView2 runtime (предустановлен в Win10+)

### Команды

```bash
pnpm install                  # установить js-зависимости
pnpm dev                      # вебовый dev-сервер на :1420 (без Tauri)
pnpm tauri:dev                # полноценный десктоп-лаунчер с hot reload
pnpm tauri:build              # собрать релиз-бинарь под текущую ОС
pnpm typecheck                # tsc --noEmit
pnpm build                    # tsc + vite build (артефакт в dist/)
cargo check --manifest-path src-tauri/Cargo.toml    # проверка Rust-части
```

## Дальше

В порядке приоритета (см. полный бриф):

1. Реальная реализация `launch_minecraft` — резолв версии, верификация ассетов, спавн JVM.
2. Microsoft OAuth + Authlib-Injector в `get_account` / `sign_in`.
3. Подключение к Go-бэкенду (auth, wallet, shop, inventory).
4. Авто-обновление лаунчера через Tauri updater.
5. In-game Fabric-мод `visual-core`: кастомное меню + client-to-client visibility.

## Лицензия

TBD.
