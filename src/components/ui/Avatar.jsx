import { getInitials, getAvatarColor } from "../../utils/helpers";

// Props: name (string), size ("sm" | "md")
// Usage: <Avatar name="Sarah Mitchell" size="md" />
const Avatar = ({ name, size = "md" }) => {
  const initials = getInitials(name);
  const color = getAvatarColor(initials);

  // size variants — "sm" for table rows, "md" for cards/drawer
  const sizeClass = size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm";

  return (
    <div
      className={`
        ${sizeClass} ${color}
        rounded-full flex items-center justify-center
        text-white font-semibold flex-shrink-0
      `}
    >
      {initials}
    </div>
  );
};

export default Avatar;
