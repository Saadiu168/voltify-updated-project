import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isSubPage = location.pathname.split('/').filter(Boolean).length > 0 && 
                    !['workers', 'chat', 'jobs', 'profile'].includes(location.pathname.substring(1));

  return (
    <header className="sticky top-0 left-0 right-0 bg-card/80 backdrop-blur-lg px-4 sm:px-10 py-4 border-b border-white/5 flex justify-between items-center z-40">
      <div className="flex items-center gap-3">
        {isSubPage && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-text-muted hover:text-primary -ml-2"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={24} />
          </Button>
        )}
        <Link to="/">
          <Logo />
        </Link>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="text-sm font-medium text-text-muted hidden sm:block">v1.0.5 Production</div>
        <Button variant="ghost" size="icon" className="text-text-muted hover:text-gold transition-colors">
          <Bell size={20} />
        </Button>
      </div>
    </header>
  );
}
