import { useEffect, useRef, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import Button from "../ui/Button";
import { useWalletStore, MOMO_PROVIDERS } from "../../store/walletStore";

const QUICK_AMOUNTS = [10, 20, 50, 100];

const TopUpModal = ({ onClose }) => {
  const topUp = useWalletStore((s) => s.topUp);
  const [amount, setAmount] = useState(20);
  const [provider, setProvider] = useState(MOMO_PROVIDERS[0]);
  const [stage, setStage] = useState("form"); // form | processing | done

  // Closing the sheet mid-confirmation cancels the top-up.
  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleConfirm = () => {
    if (!amount || amount <= 0) return;
    setStage("processing");
    timerRef.current = setTimeout(() => {
      topUp(Number(amount), provider);
      setStage("done");
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-40 flex flex-col justify-end bg-ink-950/50 md:items-center md:justify-center">
      <div className="w-full rounded-t-3xl bg-white p-5 dark:bg-ink-950 md:max-w-sm md:rounded-3xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-ink-900 dark:text-ink-50">Top up wallet</h3>
          <button onClick={onClose} className="rounded-full p-1.5 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800">
            <X size={18} />
          </button>
        </div>

        {stage === "form" && (
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">Amount (GHS)</p>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-ink-200 bg-ink-50 px-3 py-2.5 text-lg font-semibold text-ink-900 outline-none focus:border-brand-400 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-50"
              />
              <div className="mt-2 flex gap-2">
                {QUICK_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAmount(a)}
                    className="rounded-full bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-700 dark:bg-ink-800 dark:text-ink-200"
                  >
                    GHS {a}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">Pay with</p>
              <div className="space-y-2">
                {MOMO_PROVIDERS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setProvider(p)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-medium ${
                      provider === p
                        ? "border-brand-400 bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300"
                        : "border-ink-100 text-ink-700 dark:border-ink-800 dark:text-ink-200"
                    }`}
                  >
                    {p}
                    {provider === p && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <Button className="w-full" onClick={handleConfirm}>
              Top up GHS {Number(amount || 0).toFixed(2)}
            </Button>
          </div>
        )}

        {stage === "processing" && (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-ink-200 border-t-brand-500" />
            <p className="text-sm text-ink-500 dark:text-ink-400">Confirm on your {provider} prompt...</p>
          </div>
        )}

        {stage === "done" && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <CheckCircle2 size={44} className="text-forest-500" />
            <p className="text-sm text-ink-500 dark:text-ink-400">
              GHS {Number(amount).toFixed(2)} added via {provider}.
            </p>
            <Button className="w-full" onClick={onClose}>
              Done
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TopUpModal;
