import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Ticket, ShieldCheck, Smartphone, ArrowUpRight } from "lucide-react";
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
      <div className="mx-auto w-full max-w-5xl space-y-6 p-4 lg:p-8">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
          <Card className="border-brand-200 bg-brand-700 p-5 text-white sm:p-6 dark:border-brand-800 dark:bg-brand-800">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-100">Available balance</p>
                <p className="mt-3 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">GHS {balance.toFixed(2)}</p>
                <p className="mt-2 text-sm text-brand-100">Use it onboard or for your next coach ticket.</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3"><Smartphone size={24} /></div>
            </div>
            <Button className="mt-6 bg-white text-brand-800 hover:bg-brand-50 sm:w-auto" onClick={() => setShowTopUp(true)}>
              <Plus size={16} /> Add money
            </Button>
          </Card>

          <Card className="flex flex-col justify-between bg-ink-50 dark:bg-ink-900">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-ink-800">
                <ShieldCheck size={19} />
              </div>
              <p className="mt-4 text-sm font-bold text-ink-800 dark:text-ink-100">Ready for the mate</p>
              <p className="mt-1 text-xs leading-5 text-ink-500">Board first, then pay your exact fare from this wallet when the mate comes round.</p>
            </div>
            <Link to="/" className="mt-4 flex items-center gap-1 text-xs font-bold text-brand-600">Plan a ride <ArrowUpRight size={13} /></Link>
          </Card>
        </div>

        {tickets.length > 0 && (
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Upcoming tickets</p>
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
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-ink-400">Recent activity</p>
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
