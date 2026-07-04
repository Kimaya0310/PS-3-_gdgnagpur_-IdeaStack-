import { Bell, Bot, Home, Search, UserRound, UsersRound } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo.jsx";
import { currentFarmer } from "../data/mockData.js";

const navItems = [
  { label: "Home", to: "/", icon: Home },
  { label: "Connections", to: "/connections", icon: UsersRound },
  { label: "AI Assistant", to: "/assistant", icon: Bot },
  { label: "Profile", to: "/profile", icon: UserRound }
];

function navClass({ isActive }) {
  return `focus-ring flex h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition ${
    isActive ? "bg-primary text-white" : "text-slate-600 hover:bg-green-50 hover:text-primary"
  }`;
}

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-surface pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo />
          <label className="hidden h-10 flex-1 max-w-sm items-center gap-2 rounded-lg bg-slate-100 px-3 text-slate-500 lg:flex">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search farmers and posts</span>
            <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search farmers, crops, schemes" />
          </label>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClass}>
                <item.icon size={18} aria-hidden="true" />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button className="icon-button" type="button" aria-label="Notifications">
              <Bell size={20} aria-hidden="true" />
            </button>
            <img className="h-10 w-10 rounded-full object-cover" src={currentFarmer.profilePhoto} alt={`${currentFarmer.name} profile`} />
          </div>
        </div>
      </header>

      <Outlet />

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white px-2 py-2 md:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold ${isActive ? "text-primary" : "text-slate-500"}`}>
            <item.icon size={20} aria-hidden="true" />
            {item.label === "AI Assistant" ? "AI" : item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
