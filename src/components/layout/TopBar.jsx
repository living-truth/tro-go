import { Link } from "react-router-dom";
import { Wallet, Bus } from "lucide-react";
import { useWalletStore } from "../../store/walletStore";

const TopBar = ({ title }) => {
  const balance = useWalletStore((s) => s.balance);

  return (
    <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between border-b border-ink-200/80 bg-white/95 px-4 py-3 backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 md:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white md:hidden">
          <Bus size={18} />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-400 md:hidden">Smart Transport System</p>
          <h1 className="text-lg font-semibold text-ink-900 dark:text-ink-50 md:text-xl">{title}</h1>
        </div>
      </div>
      <Link
        to="/wallet"
        className="flex min-h-10 items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-ink-800 shadow-sm transition hover:border-brand-300 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100"
      >
        <Wallet size={15} className="text-brand-500" />
        GHS {balance.toFixed(2)}
      </Link>
    </header>
  );
};

export default TopBar;
