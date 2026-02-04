import { MapPin, Briefcase, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobCardProps {
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
}

const JobCard = ({ title, company, location, type, salary }: JobCardProps) => {
  return (
    <div className="bg-card rounded-2xl p-5 card-shadow border border-border 
                    hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">{title}</h4>
          <p className="text-sm text-muted-foreground mt-0.5">{company}</p>
        </div>
        <span className="shrink-0 px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
          {type}
        </span>
      </div>
      
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <span className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          {location}
        </span>
        {salary && (
          <span className="flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" />
            {salary}
          </span>
        )}
      </div>
      
      <Button variant="outline" size="sm" className="w-full group">
        View Details
        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
};

export default JobCard;
