export default function Drawer({ item, type, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/30 flex justify-end z-50">
      <div className="w-[350px] bg-white h-full p-5 shadow-xl overflow-y-auto">
        <button onClick={onClose} className="mb-4 text-sm text-slate-400">
          Close ✕
        </button>

        {type === "property" && (
          <>
            <img src={item.image} className="rounded-xl mb-4" />
            <h2 className="font-bold text-lg">{item.title}</h2>
            <p className="text-sm text-slate-500">{item.address}</p>
            <p className="mt-2">{item.description}</p>
          </>
        )}

        {type === "lead" && (
          <>
            <h2 className="font-bold">{item.name}</h2>
            <p>{item.email}</p>
            <p className="text-sm mt-2">{item.notes}</p>
          </>
        )}

        {type === "pipeline" && (
          <>
            <h2 className="font-bold">{item.leadName}</h2>
            <p>{item.property}</p>
            <p>{item.value}</p>
          </>
        )}
      </div>
    </div>
  );
}
