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
    <nav className="sticky bottom-0 z-20 flex border-t border-ink-100 bg-white/95 backdrop-blur dark:border-ink-800 dark:bg-ink-950/95 md:hidden">
      {ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-1 py-2.5 text-xs font-medium transition ${
              isActive
                ? "text-brand-600 dark:text-brand-400"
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
