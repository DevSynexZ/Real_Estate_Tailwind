// Props: label, value, change, icon, colorClass, dark
const KPICard = ({ label, value, change, icon, colorClass, dark = false }) => (
  <div
    className={`
      relative group overflow-hidden p-5 transition-all duration-500
      /* The "Straight" Left Edge */
      rounded-r-2xl rounded-l-none 
      
      /* Base State: Transparent so only the icon is visible */
      bg-transparent

      
      /* Shadow only appears on hover to define the shape */
      hover:shadow-2xl hover:shadow-orange-900/20
    `}
  >
    {/* The Hover Transition Layer: Bluish-Orange mix that slides in */}
    <div
      className={`
      absolute inset-0 w-0 transition-all duration-700 ease-in-out 
      group-hover:w-full pointer-events-none
      bg-gradient-to-r from-blue-600/40 via-[#0D1524] to-orange-500/50
    `}
    />

    {/* Content Wrapper */}
    <div className="relative z-10 flex items-start justify-between">
      {/* Text: Hidden by default (opacity-0), reveals on hover */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        <p className="text-[14px] font-bold uppercase tracking-[0.15em] mb-1 text-teal-400/80">
          {label}
        </p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {change && (
          <p className="text-xs text-emerald-400 font-medium mt-1 flex items-center gap-1">
            <span className="opacity-70">↑</span> {change}
          </p>
        )}
      </div>

      {/* Icon: Always visible, moves/scales on hover */}
      <div
        className={`
          w-20 h-20 rounded-xl flex items-center justify-center text-xl 
          transition-all duration-500 
          group-hover:scale-110 group-hover:rotate-6
          ${colorClass}
        `}
      >
        {icon}
      </div>
    </div>
  </div>
);

export default KPICard;
