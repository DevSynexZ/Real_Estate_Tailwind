import { PROPERTIES } from "../data/properties";
import { LEADS } from "../data/leads";
import { ACTIVITIES } from "../data/pipeline";
import KPICard from "../components/ui/KPICard";
import building from "../../public/build.jpg";

export default function Dashboard({ onNavigate }) {
  // ── DERIVED DATA (important pattern)
  const totalProperties = PROPERTIES.length;
  const totalLeads = LEADS.length;
  const revenue = PROPERTIES.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="p-5 space-y-6">
      {/* ── KPI GRID */}

      <div className="flex grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 ">
        <div className=" bg-cover bg-center bg-fixed rounded-lg" style={{ backgroundImage: `url(${building})` }}>
          <KPICard
            label="Total Properties"
            value={totalProperties}
            icon="🏠"
            colorClass="bg-emerald-100 text-emerald-600 rounded-lg"
          />

          <KPICard
            label="Total Leads"
            value={totalLeads}
            icon="👥"
            colorClass="bg-blue-100 text-blue-600"
          />

          <KPICard
            label="Total Portfolio Value"
            value={`$${(revenue / 1000000).toFixed(1)}M`}
            icon="💰"
            colorClass="bg-slate-700 text-white"
            dark
          />
        </div>
      </div>

      {/* ── QUICK ACTIONS */}
      <div className="flex gap-3">
        <button
          onClick={() => onNavigate("properties")}
          className="px-4 py-2 bg-emerald-500 text-white rounded-xl"
        >
          View Properties
        </button>

        <button
          onClick={() => onNavigate("leads")}
          className="px-4 py-2 bg-blue-500 text-white rounded-xl"
        >
          View Leads
        </button>
      </div>

      {/* ── ACTIVITY FEED */}
      {/* <div className="bg-white rounded-2xl p-5 border border-slate-100">
        <h2 className="text-sm font-semibold mb-4">Recent Activity</h2>

        <div className="space-y-3">
          {ACTIVITIES.map((a) => (
            <div key={a.id} className="flex items-center gap-3 text-sm">
              <span>{a.icon}</span>
              <p className="flex-1 text-slate-600">{a.text}</p>
              <span className="text-xs text-slate-400">{a.time}</span>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
}
