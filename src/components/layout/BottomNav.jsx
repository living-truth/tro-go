import { NavLink } from "react-router-dom";
import { Route, MapPin, Bus, Wallet, Bookmark } from "lucide-react";

const ITEMS = [
  { to: "/", label: "Plan", icon: Route, end: true },
  { to: "/map", label: "Map", icon: MapPin },
  { to: "/booking", label: "Book", icon: Bus },
  { to: "/wallet", label: "Wallet", icon: Wallet },
  { to: "/saved", label: "Saved", icon: Bookmark },
];

const BottomNav = () => {
  return (
    <nav className="sticky bottom-0 z-20 flex border-t border-ink-200/80 bg-white/95 px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 md:hidden">
      {ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `relative flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition ${
              isActive
                ? "bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                : "text-ink-400 hover:text-ink-600 dark:text-ink-500 dark:hover:text-ink-300"
            }`
          }
        >
          <Icon size={20} strokeWidth={2.2} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
