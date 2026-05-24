import { useEffect, useState } from "react";
import { getAccount, type AccountInfo } from "../lib/tauri";

export default function Account() {
  const [acc, setAcc] = useState<AccountInfo | null>(null);

  useEffect(() => {
    getAccount().then(setAcc);
  }, []);

  if (!acc) {
    return <div className="text-fg-dim p-8 font-mono text-sm">loading…</div>;
  }

  return (
    <div className="flex h-full flex-col gap-6 px-8 py-7">
      <div>
        <div className="section-title">account</div>
        <h1 className="mt-2 font-mono text-2xl font-bold tracking-wider">
          IDENTITY
        </h1>
        <p className="text-fg-dim mt-1 max-w-prose text-sm">
          Авторизация в Minecraft будет через Microsoft OAuth (mojang official) +
          опционально Authlib-Injector для сторонних серверов. Пока всё на
          заглушках.
        </p>
      </div>

      {acc.signed_in ? (
        <SignedIn acc={acc} />
      ) : (
        <SignedOut onMockSignIn={() => setAcc(MOCK_ACC)} />
      )}
    </div>
  );
}

const MOCK_ACC: AccountInfo = {
  signed_in: true,
  username: "_devin_",
  uuid: "00000000-0000-0000-0000-000000000001",
  kind: "offline",
};

function SignedIn({ acc }: { acc: AccountInfo }) {
  return (
    <div className="brutal-card max-w-xl">
      <div className="flex items-center gap-4">
        <div
          className="grid h-16 w-16 place-items-center font-mono text-2xl font-bold"
          style={{
            background: "var(--color-bg-elev-2)",
            border: "1px solid var(--color-accent)",
            color: "var(--color-accent)",
            boxShadow: "0 0 20px color-mix(in oklab, var(--color-accent) 30%, transparent)",
          }}
        >
          {(acc.username ?? "?").slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="label-tag">{acc.kind} account</div>
          <div className="font-mono text-xl font-bold">{acc.username}</div>
          <div className="text-fg-muted font-mono text-[11px]">
            {acc.uuid}
          </div>
        </div>
      </div>
    </div>
  );
}

function SignedOut({ onMockSignIn }: { onMockSignIn: () => void }) {
  return (
    <div className="grid max-w-2xl grid-cols-2 gap-4">
      <div className="brutal-card">
        <div className="label-tag">primary</div>
        <div className="mt-1 font-mono text-lg font-bold">Microsoft</div>
        <div className="text-fg-dim mt-1 text-xs">
          Официальная авторизация Mojang. Без неё нельзя играть на ванильных и
          большинстве publik-серверов.
        </div>
        <button type="button" className="btn-cta mt-4" disabled>
          sign in (stub)
        </button>
      </div>

      <div className="brutal-card">
        <div className="label-tag">dev</div>
        <div className="mt-1 font-mono text-lg font-bold">Offline mock</div>
        <div className="text-fg-dim mt-1 text-xs">
          Чисто для разработки UI. Не работает на онлайн-серверах.
        </div>
        <button type="button" className="btn-ghost mt-4" onClick={onMockSignIn}>
          use offline account
        </button>
      </div>
    </div>
  );
}
