import { useEffect, useState } from "react";
import { Bus, Check, CreditCard } from "lucide-react";
import { useWalletStore } from "../../store/walletStore";
import PayFareModal from "./PayFareModal";

const ActiveTripBar = () => {
  const activeBoarding = useWalletStore((s) => s.activeBoarding);
  const endBoarding = useWalletStore((s) => s.endBoarding);
  const [now, setNow] = useState(Date.now());
  const [showPay, setShowPay] = useState(false);

  useEffect(() => {
    if (!activeBoarding) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [activeBoarding]);

  if (!activeBoarding) return null;

  const elapsedMins = (now - activeBoarding.boardedAt) / 60000;
  const remainingMins = Math.max(0, Math.ceil(activeBoarding.durationMins - elapsedMins));
  const arrived = remainingMins <= 0;

  return (
    <>
      {activeBoarding.paid ? (
        <div className="flex items-center gap-3 border-b border-forest-300 bg-forest-500/10 px-4 py-2.5 dark:border-forest-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-500 text-white">
            <Bus size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">
              {activeBoarding.routeName}
            </p>
            <p className="truncate text-xs text-ink-500 dark:text-ink-400">
              {arrived ? "Arriving now at " : `${remainingMins} min to `}
              {activeBoarding.alightStationName}
            </p>
          </div>
          <button
            onClick={endBoarding}
            className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-xs font-semibold text-ink-700 shadow-sm dark:bg-ink-800 dark:text-ink-100"
          >
            <Check size={13} /> Arrived
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 border-b border-brand-300 bg-brand-50 px-4 py-2.5 dark:border-brand-800 dark:bg-brand-900/25">
          <div className="flex h-9 w-9 shrink-0 animate-pulse items-center justify-center rounded-full bg-brand-500 text-white">
            <CreditCard size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">You're on board</p>
            <p className="truncate text-xs text-ink-500 dark:text-ink-400">
              Mate's coming round — pay GHS {activeBoarding.fare.toFixed(2)}
            </p>
          </div>
          <button
            onClick={() => setShowPay(true)}
            className="shrink-0 rounded-full bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-600"
          >
            Pay fare
          </button>
        </div>
      )}

      {showPay && <PayFareModal onClose={() => setShowPay(false)} onPaid={() => setShowPay(false)} />}
    </>
  );
};

export default ActiveTripBar;
