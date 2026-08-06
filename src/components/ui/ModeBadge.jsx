import { Bus, Car } from "lucide-react";
import { MODE_META, OPERATOR_META } from "../../data/modeMeta";

const ModeBadge = ({ mode, operator }) => {
  const meta = operator ? OPERATOR_META[operator] : MODE_META[mode];
  const label = operator ?? MODE_META[mode]?.label ?? mode;
  const Icon = mode === "intercity" || operator ? Car : Bus;

  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold"
      style={{ color: meta?.color, backgroundColor: meta?.bg }}
    >
      <Icon size={12} />
      {label}
    </span>
  );
};

export default ModeBadge;
