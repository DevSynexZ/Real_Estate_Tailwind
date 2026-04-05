import { useState } from "react";

// Nav items
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "properties", label: "Properties", icon: "🏠" },
  { id: "leads", label: "Leads", icon: "👥" },
  { id: "pipeline", label: "Pipeline", icon: "⬡" },
];

const Sidebar = ({ activePage, onNavigate }) => {
  // Start collapsed by default
  const [collapsed, setCollapsed] = useState(true);

  const toggleCollapse = () => setCollapsed((prev) => !prev);

  return (
    <aside
      className={`
        ${collapsed ? "w-16" : "w-56"} 
        bg-slate-900 flex flex-col h-screen flex-shrink-0 
        transition-all duration-300
      `}
    >
      {/* Logo */}
      <div
        className={`
          flex items-center gap-2.5 px-4 py-5
          border-b border-slate-800
          ${collapsed ? "justify-center" : ""}
        `}
      >
        <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          E
        </div>
        {!collapsed && (
          <span className="font-bold text-white text-sm tracking-tight">
            EstateFlow
          </span>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-2 space-y-0.5 mt-2">
        {NAV_ITEMS.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5
              rounded-xl text-sm font-medium
              transition-all duration-150
              ${collapsed ? "justify-center" : ""}
              ${
                activePage === id
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }
            `}
          >
            <span className="text-base flex-shrink-0">{icon}</span>
            {!collapsed && label}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 mb-20 border-t border-slate-800">
        <button
          onClick={toggleCollapse}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-150"
        >
          <span className="text-base">{collapsed ? "→" : "←"}</span>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;