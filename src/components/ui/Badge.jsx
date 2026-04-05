import { STATUS_STYLES } from "../../utils/helpers";

const Badge = ({ status }) => {
  <span
    className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
${STATUS_STYLES[status] || "bg-gray-100 text-grey-600"}
        `}
  >
    {status}
  </span>;
};

export default Badge;
