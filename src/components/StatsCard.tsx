import { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  trend: "up" | "down";
}

const StatsCard = ({ title, value, change, icon: Icon, trend }: StatsCardProps) => {
  return (
    <div className="stats-card group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-[var(--transition-smooth)]">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div className={`flex items-center text-sm font-medium ${
          trend === 'up' ? 'text-[hsl(var(--marker-renewable))]' : 'text-[hsl(var(--marker-demand))]'
        }`}>
          {trend === 'up' ? (
            <TrendingUp className="h-4 w-4 mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 mr-1" />
          )}
          {change}
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
          {value}
        </h3>
        <p className="text-muted-foreground font-medium">
          {title}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;