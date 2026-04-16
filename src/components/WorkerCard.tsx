import { Link } from "react-router-dom";
import { Star, MapPin, Zap, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Worker } from "@/data/mockData";

interface WorkerCardProps {
  worker: Worker;
}

export function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <Link to={`/workers/${worker.id}`}>
      <Card className="overflow-hidden hover:shadow-2xl transition-all border border-white/5 rounded-2xl shadow-geometric bg-card group">
        <div className="aspect-square relative overflow-hidden">
          <img
            src={worker.image}
            alt={worker.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          
          {worker.isPrime && (
            <div className="absolute top-2 left-2 bg-gold text-secondary px-2 py-0.5 rounded-lg text-[9px] font-black flex items-center gap-1 shadow-lg">
              <Zap size={10} fill="currentColor" />
              PRIME
            </div>
          )}

          <Badge className="absolute bottom-2 left-2 bg-primary/90 text-white border-none shadow-sm text-[9px] font-bold px-2 py-0">
            {worker.skill}
          </Badge>
          
          {worker.isVerified && (
            <div className="absolute bottom-2 right-2 bg-white/20 backdrop-blur-md p-1 rounded-full">
              <ShieldCheck size={12} className="text-green-400" />
            </div>
          )}
        </div>
        <CardContent className="p-3 space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-text-main text-sm truncate">{worker.name}</h3>
            <div className="flex items-center gap-1 text-gold">
              <Star size={12} fill="currentColor" />
              <span className="text-[10px] font-bold">{worker.rating}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-text-muted opacity-60">
              <MapPin size={10} />
              <span className="text-[9px] truncate max-w-[60px]">{worker.location.split(',')[0]}</span>
            </div>
            <span className="text-xs font-black text-primary">{worker.price}</span>
          </div>
          
          <div className="pt-1 border-t border-white/5 flex justify-between items-center">
            <span className="text-[9px] text-text-muted font-medium">{worker.completedJobs || 0}+ jobs</span>
            <span className="text-[9px] text-green-500 font-bold">Online</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
