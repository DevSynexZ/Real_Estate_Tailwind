import { PROPERTIES } from "../data/properties";
import Badge from "../components/ui/Badge";

export default function Properties({ search, onOpenDrawer }) {
  const filtered = PROPERTIES.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {filtered.map((p) => (
        <div
          key={p.id}
          onClick={() => onOpenDrawer(p, "property")}
          className="bg-white rounded-2xl overflow-hidden border cursor-pointer hover:shadow-md"
        >
          <img src={p.image} className="h-40 w-full object-cover" />

          <div className="p-4 space-y-2">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-xs text-slate-400">{p.address}</p>

            <Badge status={p.status} />

            <p className="font-bold text-emerald-600">
              ${(p.price / 1000000).toFixed(1)}M
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
