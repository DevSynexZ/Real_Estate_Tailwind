import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Drawer from "./components/layout/Drawer";

import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Leads from "./pages/Leads";
import Pipeline from "./pages/Pipeline";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const [drawer, setDrawer] = useState({
    open: false,
    item: null,
    type: null,
  });

  const openDrawer = (item, type) => setDrawer({ open: true, item, type });
  const closeDrawer = () => setDrawer({ open: false, item: null, type: null });

  const handleNavigate = (newPage) => {
    setPage(newPage);
    setSearch("");
  };

  // ── RENDER ──────────────────────────────────────────────────────
  return (
    <div
      className={`flex h-screen overflow-hidden bg-slate-50 ${darkMode ? "dark" : ""}`}
    >
      {/* LEFT: Sidebar — receives active page and navigate callback */}
      <Sidebar
        activePage={page}
        onNavigate={handleNavigate}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TOP: Navbar — receives search state and handlers */}
        <Navbar
          search={search}
          onSearchChange={setSearch}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />

        {/* MIDDLE: Page content — scrollable area */}
        <main className="flex-1 overflow-y-auto bg-slate-900 bg-cover bg-center bg-fixed">
          {/* Conditional renderioveng — only the active page renders */}
          {page === "dashboard" && <Dashboard onNavigate={handleNavigate} />}
          {page === "properties" && (
            <Properties search={search} onOpenDrawer={openDrawer} />
          )}
          {page === "leads" && (
            <Leads search={search} onOpenDrawer={openDrawer} />
          )}
          {page === "pipeline" && <Pipeline onOpenDrawer={openDrawer} />}
        </main>
      </div>
      {/* OVERLAY: Drawer — renders on top of everything when open */}
      {drawer.open && (
        <Drawer item={drawer.item} type={drawer.type} onClose={closeDrawer} />
      )}
    </div>
  );
}
