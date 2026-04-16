import { User, Settings, CreditCard, MapPin, Bell, Shield, HelpCircle, LogOut, ChevronRight, Camera, Briefcase, Star, Zap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { useState } from "react";
import { generateWorkerImage } from "@/services/geminiService";
import { cn } from "@/lib/utils";

export default function Profile() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [profileImage, setProfileImage] = useState("https://picsum.photos/seed/userprofile/400/400");
  const [genSize, setGenSize] = useState<"1K" | "2K" | "4K">("1K");
  const [role, setRole] = useState<"user" | "worker">("user");

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    const result = await generateWorkerImage("A friendly user profile picture", genSize);
    if (result) {
      setProfileImage(result);
    }
    setIsGenerating(false);
  };

  const menuItems = [
    { icon: User, label: "Edit Profile", path: "#" },
    { icon: MapPin, label: "Saved Addresses", path: "#" },
    { icon: CreditCard, label: "Payment Methods", path: "#" },
    { icon: Bell, label: "Notifications", path: "#" },
    { icon: Shield, label: "Security", path: "#" },
  ];

  const sellerItems = [
    { icon: Briefcase, label: "My Services", path: "#" },
    { icon: Star, label: "My Reviews", path: "#" },
    { icon: CreditCard, label: "Earnings", path: "#" },
    { icon: Settings, label: "Service Settings", path: "#" },
  ];

  const legalItems = [
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Cookie Policy", path: "/cookies" },
  ];

  return (
    <div className="px-4 py-8 space-y-8 bg-bg min-h-full pb-24">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full"></div>
          <Avatar className="w-28 h-28 border-4 border-card shadow-2xl relative">
            <AvatarImage src={profileImage} />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <button 
            onClick={handleGenerateImage}
            disabled={isGenerating}
            className="absolute bottom-0 right-0 p-2.5 bg-primary text-white rounded-xl shadow-lg hover:bg-primary/90 transition-colors disabled:opacity-50 border-2 border-card"
          >
            <Camera size={18} className={isGenerating ? "animate-pulse" : ""} />
          </button>
        </div>
        <div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-black text-text-main">John Doe</h1>
            {role === "worker" && (
              <div className="bg-gold text-secondary px-2 py-0.5 rounded-lg text-[9px] font-black flex items-center gap-1">
                <Zap size={10} fill="currentColor" />
                PRIME
              </div>
            )}
          </div>
          <p className="text-sm text-text-muted">johndoe@example.com</p>
        </div>

        {/* Role Toggle */}
        <div className="bg-card p-1 rounded-2xl border border-white/5 flex w-full max-w-xs shadow-geometric">
          <button 
            onClick={() => setRole("user")}
            className={cn(
              "flex-1 py-2 rounded-xl text-xs font-bold transition-all",
              role === "user" ? "bg-primary text-white shadow-lg" : "text-text-muted hover:text-text-main"
            )}
          >
            User Mode
          </button>
          <button 
            onClick={() => setRole("worker")}
            className={cn(
              "flex-1 py-2 rounded-xl text-xs font-bold transition-all",
              role === "worker" ? "bg-gold text-secondary shadow-lg" : "text-text-muted hover:text-text-main"
            )}
          >
            Worker Mode
          </button>
        </div>

        {/* AI Image Generation Controls */}
        <div className="bg-card p-4 rounded-2xl w-full max-w-xs space-y-3 border border-white/5 shadow-geometric">
          <div className="flex justify-between items-center">
            <p className="text-[10px] font-black text-text-muted uppercase tracking-widest">AI Profile Generator</p>
            <div className="flex gap-1.5">
              {(["1K", "2K", "4K"] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setGenSize(size)}
                  className={cn(
                    "px-2 py-0.5 text-[9px] font-black rounded-md transition-all",
                    genSize === size ? "bg-primary text-white" : "bg-white/5 text-text-muted hover:bg-white/10"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-[10px] h-9 font-black border-white/10 bg-white/5 hover:bg-white/10"
            onClick={handleGenerateImage}
            disabled={isGenerating}
          >
            {isGenerating ? "Generating..." : "Regenerate with AI"}
          </Button>
        </div>
      </div>

      {/* Stats (Worker Mode Only) */}
      {role === "worker" && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center shadow-geometric">
            <p className="text-[9px] text-text-muted font-bold uppercase">Earnings</p>
            <p className="text-sm font-black text-gold">Rs. 12.5k</p>
          </div>
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center shadow-geometric">
            <p className="text-[9px] text-text-muted font-bold uppercase">Jobs</p>
            <p className="text-sm font-black text-primary">48</p>
          </div>
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center shadow-geometric">
            <p className="text-[9px] text-text-muted font-bold uppercase">Rating</p>
            <p className="text-sm font-black text-gold">4.9</p>
          </div>
        </div>
      )}

      {/* Menu Sections */}
      <div className="space-y-6">
        <section className="bg-card rounded-3xl border border-white/5 overflow-hidden shadow-geometric">
          {(role === "user" ? menuItems : sellerItems).map((item, idx) => (
            <div key={item.label}>
              <Link to={item.path} className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-text-muted group-hover:text-primary transition-colors">
                    <item.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-text-main">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-text-muted opacity-30" />
              </Link>
              {idx < (role === "user" ? menuItems : sellerItems).length - 1 && <Separator className="bg-white/5" />}
            </div>
          ))}
        </section>

        <section className="bg-card rounded-3xl border border-white/5 overflow-hidden shadow-geometric">
          <Link to="#" className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-text-muted group-hover:text-primary transition-colors">
                <HelpCircle size={20} />
              </div>
              <span className="text-sm font-bold text-text-main">Help & Support</span>
            </div>
            <ChevronRight size={18} className="text-text-muted opacity-30" />
          </Link>
        </section>

        <section className="space-y-3 px-2">
          <h3 className="text-[10px] font-black text-text-muted uppercase tracking-widest px-2">Legal</h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2 px-2">
            {legalItems.map(item => (
              <Link key={item.path} to={item.path} className="text-xs text-text-muted hover:text-primary font-bold transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        <Button variant="ghost" className="w-full py-7 text-red-500 hover:text-red-400 hover:bg-red-500/10 font-black gap-2 rounded-3xl border border-red-500/10">
          <LogOut size={20} />
          Log Out
        </Button>
      </div>

      <div className="text-center pt-4">
        <p className="text-[10px] text-text-muted font-bold opacity-30 uppercase tracking-widest">Voltify v1.0.5 Production</p>
      </div>
    </div>
  );
}

