import { useState, type ComponentType } from "react";
import Sidebar, { type PageKey } from "./components/Sidebar";
import StatusBar from "./components/StatusBar";
import Home from "./pages/Home";
import Versions from "./pages/Versions";
import Mods from "./pages/Mods";
import Settings from "./pages/Settings";
import Account from "./pages/Account";

const pages: Record<PageKey, ComponentType> = {
  home: Home,
  versions: Versions,
  mods: Mods,
  settings: Settings,
  account: Account,
};

export default function App() {
  const [page, setPage] = useState<PageKey>("home");
  const PageComponent = pages[page];

  return (
    <div className="relative z-10 flex h-screen w-screen">
      <Sidebar current={page} onNavigate={setPage} />
      <main className="flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <PageComponent />
        </div>
        <StatusBar />
      </main>
    </div>
  );
}
