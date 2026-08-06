import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import { useWalletStore } from "../../store/walletStore";

const TopBar = ({ title }) => {
  const balance = useWalletStore((s) => s.balance);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-ink-100 bg-white/90 px-4 py-3 backdrop-blur dark:border-ink-800 dark:bg-ink-950/90 md:px-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600 dark:text-brand-400 md:hidden">
          Tro Go
        </p>
        <h1 className="text-lg font-semibold text-ink-900 dark:text-ink-50 md:text-xl">{title}</h1>
      </div>
      <Link
        to="/wallet"
        className="flex items-center gap-1.5 rounded-full border border-ink-100 bg-ink-50 px-3 py-1.5 text-sm font-semibold text-ink-800 transition hover:border-brand-300 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100"
      >
        <Wallet size={15} className="text-brand-500" />
        GHS {balance.toFixed(2)}
      </Link>
    </header>
  );
};

export default TopBar;
