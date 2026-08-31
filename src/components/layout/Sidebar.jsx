import { NavLink } from "react-router-dom";
import { Route, MapPin, Bus, Wallet, Bookmark, Radio, ArrowUpRight } from "lucide-react";

const ITEMS = [
  { to: "/", label: "Plan a journey", icon: Route, end: true },
  { to: "/map", label: "Live map", icon: MapPin },
  { to: "/booking", label: "Book intercity", icon: Bus },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/saved", label: "Saved", icon: Bookmark },
];

const Sidebar = () => (
  <aside className="hidden w-72 shrink-0 flex-col border-r border-ink-200/80 bg-white px-5 py-6 dark:border-ink-800 dark:bg-ink-950 md:flex">
    <div className="mb-9 flex items-center gap-3 px-2">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-sm">
        <Bus size={21} />
      </div>
      <div>
        <p className="text-lg font-bold tracking-tight text-ink-900 dark:text-ink-50">Smart Transport System</p>
        <p className="text-xs text-ink-400">Ghana transit companion</p>
      </div>
    </div>

    <nav className="flex flex-col gap-1">
      {ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              isActive
                ? "bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300"
                : "text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
            }`
          }
        >
          <Icon size={18} strokeWidth={2.2} />
          {label}
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto rounded-2xl border border-brand-100 bg-brand-50 p-4 dark:border-brand-900 dark:bg-brand-900/20">
      <div className="mb-2 flex items-center gap-2 text-brand-700 dark:text-brand-300">
        <Radio size={15} />
        <p className="text-xs font-bold uppercase tracking-[0.14em]">Network status</p>
      </div>
      <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">Accra simulation active</p>
      <NavLink to="/map" className="mt-3 flex items-center gap-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
        Open live map <ArrowUpRight size={13} />
      </NavLink>
    </div>
  </aside>
);

export default Sidebar;
