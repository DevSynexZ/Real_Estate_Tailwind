import { PIPELINE_DATA } from "../data/pipeline";

export default function Pipeline({ onOpenDrawer }) {
  return (
    <div className="p-5 grid gap-5 overflow-y-auto">
      {Object.entries(PIPELINE_DATA).map(([stage, items]) => (
        <div key={stage} className="min-w-[250px] bg-slate-100 p-3 rounded-xl">
          <h2 className="text-sm font-semibold mb-3">{stage}</h2>

          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenDrawer(item, "pipeline")}
                className="bg-white p-3 rounded-lg text-sm cursor-pointer hover:shadow"
              >
                <p className="font-medium">{item.leadName}</p>
                <p className="text-xs text-slate-400">{item.property}</p>
                <p className="text-xs text-emerald-500">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
