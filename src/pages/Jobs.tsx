import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockJobs, workers } from "@/data/mockData";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const getStatusColor = (status: string) => {
  switch (status) {
    case "Pending": return "bg-amber-100 text-amber-600";
    case "In Progress": return "bg-blue-100 text-blue-600";
    case "Completed": return "bg-green-100 text-green-600";
    default: return "bg-slate-100 text-slate-600";
  }
};

const JobCard = ({ job }: { job: typeof mockJobs[0]; key?: string }) => {
  const worker = workers.find(w => w.id === job.workerId);
  return (
    <Card className="border-none rounded-xl shadow-geometric bg-card overflow-hidden">
      <div className={cn("h-1 w-full", job.status === "In Progress" ? "bg-primary" : "bg-transparent")}></div>
      <CardContent className="p-4 space-y-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100">
              <img src={worker?.image} alt={worker?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h3 className="font-bold text-text-main text-sm">{job.service}</h3>
              <p className="text-xs text-text-muted">{worker?.name}</p>
            </div>
          </div>
          <Badge className={cn("border-none text-[10px] font-bold px-2 py-0.5", getStatusColor(job.status))}>
            {job.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-text-muted opacity-60">
              <Calendar size={12} />
              <span className="text-[10px] font-medium">{job.date}</span>
            </div>
          </div>
          <Link to={`/workers/${job.workerId}`} className="text-primary text-[10px] font-bold flex items-center gap-0.5">
            Details <ChevronRight size={10} />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Jobs() {
  return (
    <div className="px-4 py-6 space-y-6">
      <h1 className="text-2xl font-bold text-secondary">My Jobs</h1>
      
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="w-full bg-slate-100 p-1 rounded-xl h-12">
          <TabsTrigger value="active" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold text-xs">Active</TabsTrigger>
          <TabsTrigger value="completed" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold text-xs">Completed</TabsTrigger>
          <TabsTrigger value="cancelled" className="flex-1 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-bold text-xs">Cancelled</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="mt-6 space-y-4">
          {mockJobs.filter(j => j.status !== "Completed").map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </TabsContent>
        
        <TabsContent value="completed" className="mt-6 space-y-4">
          {mockJobs.filter(j => j.status === "Completed").map(job => (
            <JobCard key={job.id} job={job} />
          ))}
          {mockJobs.filter(j => j.status === "Completed").length === 0 && (
            <div className="text-center py-20 text-slate-400 text-sm">No completed jobs yet.</div>
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="mt-6">
          <div className="text-center py-20 text-slate-400 text-sm">No cancelled jobs.</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

