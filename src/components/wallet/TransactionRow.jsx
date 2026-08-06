import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

const TransactionRow = ({ tx }) => {
  const isCredit = tx.amount > 0;
  const date = new Date(tx.timestamp);

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isCredit ? "bg-forest-500/10 text-forest-500" : "bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400"
        }`}
      >
        {isCredit ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-800 dark:text-ink-100">{tx.label}</p>
        <p className="text-xs text-ink-400">
          {date.toLocaleDateString(undefined, { month: "short", day: "numeric" })} ·{" "}
          {date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
      <span className={`text-sm font-semibold ${isCredit ? "text-forest-600" : "text-ink-900 dark:text-ink-50"}`}>
        {isCredit ? "+" : "-"}GHS {Math.abs(tx.amount).toFixed(2)}
      </span>
    </div>
  );
};

export default TransactionRow;
