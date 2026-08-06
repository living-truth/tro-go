import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

const Toast = ({ message, onDone, duration = 2600 }) => {
  useEffect(() => {
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [onDone, duration]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-50 flex justify-center px-4">
      <div className="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:bg-ink-100 dark:text-ink-900">
        <CheckCircle2 size={16} className="text-forest-400 dark:text-forest-600" />
        {message}
      </div>
    </div>
  );
};

export default Toast;
