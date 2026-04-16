import { Zap } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gold blur-md opacity-30 animate-pulse"></div>
        <div className="relative bg-gold p-1.5 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.5)]">
          <Zap size={20} className="text-secondary fill-secondary" strokeWidth={3} />
        </div>
      </div>
      <span className="text-2xl font-extrabold tracking-tighter text-text-main">
        Volt<span className="text-gold">ify</span>
      </span>
    </div>
  );
}
