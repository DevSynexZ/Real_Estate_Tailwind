export const formatPrice = (n) => {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;

  return `$${(n / 1000).toFixed(0)}K`;
};

// Maps a status string → Tailwind classes
// Centralizing this means you change the color in ONE place
export const STATUS_STYLES = {
  Available: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Sold: "bg-slate-100 text-slate-500 border border-slate-200",
  "Under Contract": "bg-amber-100 text-amber-700 border border-amber-200",
  New: "bg-blue-100 text-blue-700 border border-blue-200",
  Contacted: "bg-violet-100 text-violet-700 border border-violet-200",
  "Visit Scheduled": "bg-cyan-100 text-cyan-700 border border-cyan-200",
  Negotiation: "bg-orange-100 text-orange-700 border border-orange-200",
  Closed: "bg-slate-100 text-slate-500 border border-slate-200",
};

// Maps pipeline column → top border color
export const PIPELINE_COLORS = {
  "New Inquiry": "border-t-blue-400",
  "Site Visit": "border-t-cyan-400",
  Negotiation: "border-t-amber-400",
  Closed: "border-t-emerald-400",
};

// Generates initials from a full name
// "Sarah Mitchell" → "SM"
export const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

// Picks a deterministic avatar color based on initials
// Same name always gets same color — no random flickering
export const AVATAR_COLORS = [
  "bg-emerald-500",
  "bg-blue-500",
  "bg-violet-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
];

export const getAvatarColor = (initials) =>
  AVATAR_COLORS[initials.charCodeAt(0) % AVATAR_COLORS.length];
