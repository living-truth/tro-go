import { useEffect, useRef, useState } from "react";
import { X, Smartphone, CheckCircle2, AlertTriangle } from "lucide-react";
import { useWalletStore } from "../../store/walletStore";
import Button from "../ui/Button";

const STAGE = { CONFIRM: "confirm", SCANNING: "scanning", DONE: "done", FAILED: "failed" };

/** The mate's come round mid-ride — tap to pay the fare for the current trip. */
const PayFareModal = ({ onClose, onPaid }) => {
  const [stage, setStage] = useState(STAGE.CONFIRM);
  const activeBoarding = useWalletStore((s) => s.activeBoarding);
  const payActiveFare = useWalletStore((s) => s.payActiveFare);
  const balance = useWalletStore((s) => s.balance);

  // Closing the sheet mid-scan cancels the payment.
  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  if (!activeBoarding) return null;
  const insufficient = balance < activeBoarding.fare;

  const handleTap = () => {
    if (insufficient) return;
    setStage(STAGE.SCANNING);
    timerRef.current = setTimeout(() => {
      const result = payActiveFare();
      setStage(result.ok ? STAGE.DONE : STAGE.FAILED);
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col justify-end bg-ink-950/50 md:items-center md:justify-center">
      <div className="w-full rounded-t-3xl bg-white p-5 dark:bg-ink-950 md:max-w-sm md:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-ink-900 dark:text-ink-50">
            {stage === STAGE.DONE ? "Fare paid" : "Mate's collecting fares"}
          </h3>
          <button onClick={onClose} className="rounded-full p-1.5 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800">
            <X size={18} />
          </button>
        </div>

        {stage !== STAGE.DONE && (
          <p className="mb-4 text-sm text-ink-500 dark:text-ink-400">
            {activeBoarding.mode === "mmt" ? "Metro Mass" : "Trotro"} · {activeBoarding.boardStationName} → {activeBoarding.alightStationName}
          </p>
        )}

        {(stage === STAGE.CONFIRM || stage === STAGE.SCANNING) && (
          <div className="flex flex-col items-center gap-4 py-4">
            <div
              className={`flex h-24 w-24 items-center justify-center rounded-full border-4 ${
                stage === STAGE.SCANNING
                  ? "animate-pulse border-brand-400 bg-brand-50 dark:bg-brand-900/20"
                  : "border-ink-200 bg-ink-50 dark:border-ink-700 dark:bg-ink-900"
              }`}
            >
              <Smartphone size={36} className={stage === STAGE.SCANNING ? "text-brand-500" : "text-ink-400"} />
            </div>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              {stage === STAGE.SCANNING ? "Scanning..." : "Hold your phone near the mate's reader"}
            </p>
            <div className="w-full rounded-xl bg-ink-50 px-4 py-3 dark:bg-ink-900">
              <div className="flex justify-between text-sm">
                <span className="text-ink-500 dark:text-ink-400">Fare</span>
                <span className="font-semibold text-ink-900 dark:text-ink-50">GHS {activeBoarding.fare.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-ink-500 dark:text-ink-400">Wallet balance</span>
                <span className="font-semibold text-ink-900 dark:text-ink-50">GHS {balance.toFixed(2)}</span>
              </div>
            </div>
            {insufficient && (
              <p className="flex items-center gap-1.5 text-sm font-medium text-ruby-600">
                <AlertTriangle size={14} /> Insufficient balance — top up your wallet first.
              </p>
            )}
            <Button className="w-full" disabled={stage === STAGE.SCANNING || insufficient} onClick={handleTap}>
              {stage === STAGE.SCANNING ? "Scanning..." : "Tap to Pay"}
            </Button>
          </div>
        )}

        {stage === STAGE.DONE && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <CheckCircle2 size={48} className="text-forest-500" />
            <p className="text-sm text-ink-500 dark:text-ink-400">
              GHS {activeBoarding.fare.toFixed(2)} paid. Riding to{" "}
              <span className="font-semibold text-ink-800 dark:text-ink-100">{activeBoarding.alightStationName}</span>.
            </p>
            <Button className="w-full" onClick={onPaid}>
              Done
            </Button>
          </div>
        )}

        {stage === STAGE.FAILED && (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <AlertTriangle size={40} className="text-ruby-500" />
            <p className="text-sm text-ink-500 dark:text-ink-400">Payment failed. Please try again.</p>
            <Button variant="secondary" className="w-full" onClick={() => setStage(STAGE.CONFIRM)}>
              Retry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PayFareModal;
