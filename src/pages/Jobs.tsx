import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockJobs, workers } from "@/data/mockData";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
    case "In Progress": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    case "Completed": return "bg-green-500/10 text-green-500 border-green-500/20";
    default: return "bg-white/5 text-text-muted border-white/10";
  }
};

const JobCard = ({ job }: { job: typeof mockJobs[0]; key?: string }) => {
  const worker = workers.find(w => w.id === job.workerId);
  return (
    <Card className="border border-white/5 rounded-2xl shadow-geometric bg-card overflow-hidden">
      <div className={cn("h-1 w-full", job.status === "In Progress" ? "bg-primary" : "bg-transparent")}></div>
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
              <img src={worker?.image} alt={worker?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h3 className="font-bold text-text-main text-sm tracking-tight">{job.service}</h3>
              <p className="text-xs text-text-muted opacity-70">{worker?.name}</p>
            </div>
          </div>
          <Badge className={cn("border text-[10px] font-black px-2 py-0.5 uppercase tracking-wider", getStatusColor(job.status))}>
            {job.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-text-muted opacity-60">
              <Calendar size={12} />
              <span className="text-[10px] font-bold uppercase tracking-tight">{job.date}</span>
            </div>
          </div>
          <Link to={`/workers/${job.workerId}`} className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-0.5 hover:underline">
            Details <ChevronRight size={10} />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Jobs() {
  return (
    <div className="px-4 py-6 space-y-6 bg-bg min-h-full">
      <h1 className="text-2xl font-black text-text-main tracking-tight">My Jobs</h1>
      
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="w-full bg-card border border-white/5 p-1 rounded-2xl h-14 shadow-geometric">
          <TabsTrigger value="active" className="flex-1 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white font-black text-[10px] uppercase tracking-widest transition-all">Active</TabsTrigger>
          <TabsTrigger value="completed" className="flex-1 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white font-black text-[10px] uppercase tracking-widest transition-all">Completed</TabsTrigger>
          <TabsTrigger value="cancelled" className="flex-1 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white font-black text-[10px] uppercase tracking-widest transition-all">Cancelled</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="mt-8 space-y-4">
          {mockJobs.filter(j => j.status !== "Completed").map(job => (
            <JobCard key={job.id} job={job} />
          ))}
          {mockJobs.filter(j => j.status !== "Completed").length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-white/10">
              <p className="text-text-muted text-xs italic">No active jobs found.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="mt-8 space-y-4">
          {mockJobs.filter(j => j.status === "Completed").map(job => (
            <JobCard key={job.id} job={job} />
          ))}
          {mockJobs.filter(j => j.status === "Completed").length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-white/10">
              <p className="text-text-muted text-xs italic">No completed jobs yet.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="mt-8">
          <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-white/10">
            <p className="text-text-muted text-xs italic">No cancelled jobs.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

