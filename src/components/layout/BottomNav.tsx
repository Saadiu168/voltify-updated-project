import { Link, useLocation } from "react-router-dom";
import { Home, Briefcase, MessageSquare, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Briefcase, label: "Jobs", path: "/jobs" },
    { icon: MessageSquare, label: "Chat", path: "/chat" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-white/5 px-6 py-3 flex justify-between items-center z-50 safe-bottom shadow-2xl">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              isActive ? "text-gold scale-110" : "text-text-muted opacity-50 hover:opacity-100"
            )}
          >
            <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            {isActive && (
              <div className="w-1 h-1 bg-gold rounded-full mt-0.5 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
