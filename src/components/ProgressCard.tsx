import { Progress } from "@/components/ui/progress";

interface ProgressCardProps {
  title: string;
  titleBn?: string;
  progress: number;
  budget?: string;
  target?: string;
}

const ProgressCard = ({ title, titleBn, progress, budget, target }: ProgressCardProps) => {
  return (
    <div className="bg-card rounded-2xl p-5 card-shadow border border-border">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h4 className="font-semibold text-foreground">{title}</h4>
          {titleBn && <p className="text-sm text-muted-foreground mt-0.5">{titleBn}</p>}
        </div>
        <span className="text-2xl font-bold text-primary">{progress}%</span>
      </div>
      
      <Progress value={progress} className="h-3 mb-3" />
      
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        {budget && <span>Budget: {budget}</span>}
        {target && <span>Target: {target}</span>}
      </div>
    </div>
  );
};

export default ProgressCard;
