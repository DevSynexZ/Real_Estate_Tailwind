import { LEADS } from "../data/leads";
import Badge from "../components/ui/Badge";
import Avatar from "../components/ui/Avatar";

export default function Leads({ search, onOpenDrawer }) {
  const filtered = LEADS.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-5 space-y-3">
      {filtered.map((l) => (
        <div
          key={l.id}
          onClick={() => onOpenDrawer(l, "lead")}
          className="bg-white border rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:shadow"
        >
          <Avatar name={l.name} />

          <div className="flex-1">
            <h3 className="font-medium">{l.name}</h3>
            <p className="text-xs text-slate-400">{l.email}</p>
          </div>

          <Badge status={l.status} />
        </div>
      ))}
    </div>
  );
}
