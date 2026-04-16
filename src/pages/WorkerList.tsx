import { useSearchParams, Link } from "react-router-dom";
import { ChevronLeft, Filter, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { WorkerCard } from "@/components/WorkerCard";
import { workers } from "@/data/mockData";
import { motion } from "motion/react";
import { useState, useMemo } from "react";

export default function WorkerList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const initialSearch = searchParams.get("q") || "";
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const filteredWorkers = useMemo(() => {
    return workers.filter(w => {
      const matchesCategory = category 
        ? w.skill.toLowerCase().includes(category.toLowerCase())
        : true;
      const matchesSearch = searchQuery
        ? w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          w.skill.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [category, searchQuery]);

  const clearSearch = () => {
    setSearchQuery("");
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("q");
    setSearchParams(newParams);
  };

  return (
    <div className="px-4 py-6 space-y-6 bg-bg min-h-full pb-24">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="p-2 bg-card rounded-xl shadow-geometric border border-white/5">
            <ChevronLeft size={20} className="text-text-main" />
          </Link>
          <h1 className="text-xl font-black text-text-main tracking-tight">
            {category ? `${category}s` : "Available Pros"}
          </h1>
        </div>
        <Button variant="ghost" size="icon" className="bg-card shadow-geometric rounded-xl border border-white/5 text-text-muted hover:text-primary">
          <Filter size={20} />
        </Button>
      </header>

      <div className="relative group">
        <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted opacity-50" size={18} />
        <Input 
          placeholder="Search by name or skill..." 
          className="pl-12 py-7 bg-card border-white/5 rounded-2xl shadow-geometric focus:ring-primary text-base"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filteredWorkers.map((worker, idx) => (
          <motion.div
            key={worker.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <WorkerCard worker={worker} />
          </motion.div>
        ))}
      </div>

      {filteredWorkers.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="w-20 h-20 bg-card rounded-full flex items-center justify-center mx-auto border border-white/5 shadow-geometric">
            <Search size={32} className="text-text-muted opacity-20" />
          </div>
          <div className="space-y-1">
            <p className="text-text-main font-bold">No pros found</p>
            <p className="text-text-muted text-xs">Try adjusting your search or filters</p>
          </div>
          <Button variant="outline" className="rounded-xl font-bold border-white/10 text-primary" onClick={clearSearch}>
            Clear search
          </Button>
        </div>
      )}
    </div>
  );
}
