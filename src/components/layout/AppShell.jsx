import TopBar from "./TopBar";
import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";
import ActiveTripBar from "../journey/ActiveTripBar";

const AppShell = ({ title, children, fullBleed = false }) => {
  return (
    <div className="flex min-h-svh w-full bg-white dark:bg-ink-950">
      <Sidebar />
      <div className="flex min-h-svh w-full flex-1 flex-col">
        <TopBar title={title} />
        <ActiveTripBar />
        <main className={`flex-1 overflow-y-auto ${fullBleed ? "" : "pb-2"}`}>{children}</main>
        <BottomNav />
      </div>
    </div>
  );
};

export default AppShell;
