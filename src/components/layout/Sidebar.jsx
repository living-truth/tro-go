import { NavLink } from "react-router-dom";
import { Route, MapPin, Bus, Wallet, Bookmark } from "lucide-react";

const ITEMS = [
  { to: "/", label: "Plan a journey", icon: Route, end: true },
  { to: "/map", label: "Live map", icon: MapPin },
  { to: "/booking", label: "Book intercity", icon: Bus },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/saved", label: "Saved", icon: Bookmark },
];

const Sidebar = () => (
  <aside className="hidden w-64 shrink-0 flex-col border-r border-ink-100 bg-white px-4 py-6 dark:border-ink-800 dark:bg-ink-950 md:flex">
    <div className="mb-8 px-2">
      <p className="text-lg font-bold tracking-tight text-ink-900 dark:text-ink-50">
        Tro<span className="text-brand-500"> Go</span>
      </p>
      <p className="text-xs text-ink-400">Ghana transit, planned right</p>
    </div>

    <nav className="flex flex-col gap-1">
      {ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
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
  </aside>
);

export default Sidebar;
