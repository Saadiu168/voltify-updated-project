import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Star, MapPin, Phone, MessageSquare, ShieldCheck, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { workers } from "@/data/mockData";
import { motion } from "motion/react";

export default function WorkerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === id);

  if (!worker) {
    return (
      <div className="p-10 text-center">
        <p>Worker not found</p>
        <Link to="/workers" className="text-primary">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="pb-32 bg-bg min-h-screen">
      {/* Header Image */}
      <div className="relative h-80">
        <img 
          src={worker.image} 
          alt={worker.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent"></div>
        <Link 
          to="/workers" 
          className="absolute top-6 left-4 p-2 bg-black/20 backdrop-blur-md rounded-xl text-white hover:bg-black/40 transition-colors border border-white/10"
        >
          <ChevronLeft size={20} />
        </Link>
        
        <div className="absolute bottom-6 left-4 right-4 text-white space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary text-white border-none px-3 py-1 text-xs font-bold">{worker.skill}</Badge>
            {worker.isPrime && (
              <div className="bg-gold text-secondary px-2 py-1 rounded-lg text-[10px] font-black flex items-center gap-1 shadow-lg">
                <Zap size={10} fill="currentColor" />
                PRIME PRO
              </div>
            )}
          </div>
          <h1 className="text-3xl font-black tracking-tight">{worker.name}</h1>
          <div className="flex items-center gap-4 mt-1 opacity-90 text-sm">
            <div className="flex items-center gap-1 text-gold font-bold">
              <Star size={16} fill="currentColor" />
              <span>{worker.rating} <span className="text-white/60 font-normal">({worker.reviews} reviews)</span></span>
            </div>
            <div className="flex items-center gap-1 text-white/80">
              <MapPin size={14} />
              <span>{worker.location.split(',')[0]}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center space-y-1 shadow-geometric">
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Experience</p>
            <p className="font-black text-text-main">8+ Years</p>
          </div>
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center space-y-1 shadow-geometric">
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Jobs Done</p>
            <p className="font-black text-text-main">{worker.completedJobs || 0}+</p>
          </div>
          <div className="bg-card p-4 rounded-2xl border border-white/5 text-center space-y-1 shadow-geometric">
            <p className="text-[10px] text-text-muted uppercase font-bold tracking-wider">Verified</p>
            <div className="flex justify-center">
              <ShieldCheck size={20} className="text-green-500" />
            </div>
          </div>
        </div>

        {/* About */}
        <section className="space-y-3">
          <h2 className="font-black text-xl text-text-main">About</h2>
          <p className="text-text-muted text-sm leading-relaxed">
            {worker.bio} Professional service provider known for punctuality and high-quality workmanship. Uses modern tools and follows all safety protocols.
          </p>
        </section>

        <Separator className="bg-white/5" />

        {/* Reviews */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-black text-xl text-text-main">Reviews</h2>
            <Link to="#" className="text-primary text-sm font-bold">See all</Link>
          </div>
          
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="bg-card p-5 rounded-2xl border border-white/5 space-y-3 shadow-geometric">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border border-white/10">
                      <AvatarImage src={`https://picsum.photos/seed/user${i}/400/400`} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-bold text-text-main">User {i}</p>
                      <p className="text-[10px] text-text-muted">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-gold">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={12} fill={j < 4 ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-text-muted italic leading-relaxed">
                  "Excellent service! Fixed the issue very quickly and was very professional. Highly recommended for any {worker.skill.toLowerCase()} work."
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-card/80 backdrop-blur-xl border-t border-white/5 flex gap-3 z-50 safe-bottom">
        <Button 
          variant="outline" 
          className="p-3 h-14 w-14 rounded-2xl border-white/10 bg-white/5 text-text-main font-bold hover:bg-white/10"
          asChild
        >
          <a href={`tel:${worker.phone || '+1234567890'}`}>
            <Phone size={20} />
          </a>
        </Button>
        <Button 
          variant="outline" 
          className="flex-1 h-14 rounded-2xl border-white/10 bg-white/5 text-text-main font-bold gap-2 hover:bg-white/10"
          onClick={() => navigate(`/chat/${worker.id}`)}
        >
          <MessageSquare size={18} />
          Chat
        </Button>
        <Button 
          className="flex-[2] h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black shadow-2xl shadow-primary/20"
        >
          Hire Now - {worker.price}
        </Button>
      </div>
    </div>
  );
}
