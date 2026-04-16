import { Search, Zap, Droplets, Wind, Hammer, Paintbrush } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { WorkerCard } from "@/components/WorkerCard";
import { workers, categories } from "@/data/mockData";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import React, { useState } from "react";

const iconMap: Record<string, any> = {
  Zap,
  Droplets,
  Wind,
  Hammer,
  Paintbrush,
};

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const primeWorkers = workers.filter(w => w.isPrime);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/workers?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="px-4 py-6 space-y-8 bg-bg min-h-full pb-24">
      {/* Hero Section */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-text-main">
            Find <span className="text-primary">Prime</span> Pros
          </h1>
          <p className="text-text-muted text-sm">
            Instant matching with verified technicians
          </p>
        </div>
        
        <form onSubmit={handleSearch} className="relative group">
          <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted opacity-50" size={20} />
          <Input 
            placeholder="Search electricians, plumbers..." 
            className="pl-12 py-7 bg-card border-white/5 rounded-2xl shadow-geometric focus:ring-primary text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-bold text-lg text-text-main">Categories</h2>
          <Link to="/workers" className="text-primary text-xs font-bold hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {categories.slice(0, 3).map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <Link 
                key={cat.id} 
                to={`/workers?category=${cat.id}`}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-full aspect-square bg-card rounded-2xl shadow-geometric flex flex-col items-center justify-center text-primary hover:bg-primary hover:text-white transition-all group border border-white/5">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2 group-hover:bg-white/20 transition-colors">
                    <Icon size={22} />
                  </div>
                  <span className="text-[11px] font-bold text-text-main group-hover:text-white">{cat.name.split(' ')[0]}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Prime Sellers */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-lg text-text-main">Prime Sellers</h2>
            <div className="bg-gold/10 text-gold px-2 py-0.5 rounded-full text-[10px] font-bold border border-gold/20 flex items-center gap-1">
              <Zap size={10} fill="currentColor" />
              TOP RATED
            </div>
          </div>
          <Link to="/workers" className="text-primary text-xs font-bold hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {primeWorkers.map((worker, idx) => (
            <motion.div
              key={worker.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <WorkerCard worker={worker} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-to-br from-primary to-blue-700 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-primary/30 border border-white/10">
        <div className="relative z-10 space-y-3">
          <div className="bg-white/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Limited Offer</div>
          <h3 className="text-2xl font-black leading-tight">Get 20% Off<br/>Your First Job</h3>
          <p className="text-white/70 text-sm max-w-[200px]">Book any Prime technician today and save big.</p>
          <Button variant="secondary" className="mt-4 rounded-xl font-bold bg-white text-primary hover:bg-white/90 px-6 h-12">Claim Now</Button>
        </div>
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute right-4 top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        <Zap size={120} className="absolute -right-4 top-1/2 -translate-y-1/2 text-white/5 rotate-12" />
      </section>
    </div>
  );
}
