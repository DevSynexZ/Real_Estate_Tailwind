import React, { useState } from 'react';

const ACTIVITIES = [
  { id: 1, icon: "👤", text: "New lead: James Wilson", time: "2m ago" },
  { id: 2, icon: "🏡", text: "Property 'Sunset Villa' updated", time: "1h ago" },
  { id: 3, icon: "📅", text: "Meeting scheduled with Sarah", time: "3h ago" },
];

const Navbar = ({ search, onSearchChange }) => {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <header className="h-16 md:h-14 bg-white border-b border-slate-100 flex items-center px-4 md:px-5 gap-2 md:gap-4 flex-shrink-0 relative">
      
      {/* 1. Search Bar - Shrinks on mobile, grows on desktop */}
      <div className="flex-1 relative min-w-[40px]">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 text-sm">
          🔍
        </span>
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search..."
          className="
            w-full max-w-[180px] sm:max-w-xs bg-slate-50 border border-slate-200 rounded-xl
            pl-9 pr-4 py-2 text-sm text-slate-700 placeholder-slate-400
            focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100
            transition-all
          "
        />
      </div>

      {/* 2. Action Area */}
      <div className="flex items-center gap-2 sm:gap-3 ml-auto">
        
        {/* Notifications Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowActivity(!showActivity)}
            className={`w-9 h-9 md:w-8 md:h-8 rounded-lg border flex items-center justify-center text-sm transition-colors ${
                showActivity ? 'bg-slate-100 border-slate-300' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🔔
            <span className="absolute top-1 right-1 md:-top-0.5 md:-right-0.5 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
          </button>

          {/* Activity Dropdown - Responsive positioning */}
          {showActivity && (
            <div className="fixed inset-x-4 top-16 md:absolute md:inset-auto md:right-0 md:mt-3 w-auto md:w-80 bg-white rounded-2xl p-5 border border-slate-100 shadow-2xl z-[60]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-semibold">Recent Activity</h2>
                <button onClick={() => setShowActivity(false)} className="text-slate-400 p-1">✕</button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                {ACTIVITIES.map((a) => (
                  <div key={a.id} className="flex items-start gap-3 text-sm">
                    <span className="bg-slate-50 p-2 rounded-lg">{a.icon}</span>
                    <div className="flex-1">
                      <p className="text-slate-600 leading-tight">{a.text}</p>
                      <span className="text-[10px] text-slate-400 uppercase">{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 3. User Profile - Icons only on mobile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-100">
          <div className="w-9 h-9 md:w-8 md:h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-emerald-50 ring-offset-1">
            SM
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-bold text-slate-700 leading-none">Sarah Mitchell</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Senior Agent</p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;