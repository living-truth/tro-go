import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Ticket } from "lucide-react";
import AppShell from "../components/layout/AppShell";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import TopUpModal from "../components/wallet/TopUpModal";
import TransactionRow from "../components/wallet/TransactionRow";
import { useWalletStore } from "../store/walletStore";

const WalletPage = () => {
  const balance = useWalletStore((s) => s.balance);
  const transactions = useWalletStore((s) => s.transactions);
  const tickets = useWalletStore((s) => s.tickets);
  const [showTopUp, setShowTopUp] = useState(false);

  return (
    <AppShell title="Wallet">
      <div className="mx-auto w-full max-w-2xl space-y-5 p-4 lg:p-6">
        <Card>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-400">Wallet balance</p>
          <p className="mt-1 text-4xl font-bold tracking-tight text-ink-900 dark:text-ink-50">GHS {balance.toFixed(2)}</p>
          <Button className="mt-5 w-full" onClick={() => setShowTopUp(true)}>
            <Plus size={16} /> Top up
          </Button>
        </Card>

        {tickets.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">Upcoming tickets</p>
            <div className="space-y-2 sm:grid sm:grid-cols-2 sm:gap-2 sm:space-y-0">
              {tickets.map((t) => (
                <Link key={t.id} to={`/ticket/${t.id}`}>
                  <Card className="flex items-center gap-3 transition hover:border-brand-300 hover:shadow-sm">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-500">
                      <Ticket size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900 dark:text-ink-50">
                        {t.fromCity} → {t.toCity}
                      </p>
                      <p className="text-xs text-ink-400">
                        {t.operator} · {t.date} · {t.departureTime} · Seat {t.seatNumber}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-400">Recent activity</p>
          {transactions.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink-400">No transactions yet.</p>
          ) : (
            <Card className="divide-y divide-ink-100 py-0 dark:divide-ink-800">
              {transactions.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </Card>
          )}
        </div>
      </div>

      {showTopUp && <TopUpModal onClose={() => setShowTopUp(false)} />}
    </AppShell>
  );
};

export default WalletPage;
