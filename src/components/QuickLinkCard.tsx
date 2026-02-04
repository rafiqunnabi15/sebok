import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface QuickLinkCardProps {
  to: string;
  icon: LucideIcon;
  title: string;
  titleBn?: string;
  description: string;
  variant?: "primary" | "secondary" | "accent";
}

const QuickLinkCard = ({
  to,
  icon: Icon,
  title,
  titleBn,
  description,
  variant = "primary",
}: QuickLinkCardProps) => {
  const variantStyles = {
    primary: "bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-primary-foreground",
    secondary: "bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary hover:text-secondary-foreground",
    accent: "bg-accent text-accent-foreground border-accent-foreground/10 hover:bg-primary hover:text-primary-foreground",
  };

  return (
    <Link
      to={to}
      className={`group block p-5 rounded-2xl border-2 transition-all duration-300 
                  card-shadow hover:elevated-shadow hover:-translate-y-1
                  ${variantStyles[variant]}`}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-current/10 group-hover:bg-white/20 transition-colors">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg leading-tight">
            {title}
            {titleBn && <span className="block text-sm opacity-80 mt-0.5">{titleBn}</span>}
          </h3>
          <p className="text-sm opacity-75 mt-1.5 leading-relaxed">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default QuickLinkCard;
