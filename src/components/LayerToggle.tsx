import { LucideIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface LayerToggleProps {
  id: string;
  name: string;
  color: string;
  icon: LucideIcon;
  active: boolean;
  onToggle: (id: string) => void;
}

const LayerToggle = ({ id, name, color, icon: Icon, active, onToggle }: LayerToggleProps) => {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary transition-[var(--transition-smooth)]">
      <div className="flex items-center">
        <div className={`w-4 h-4 rounded-full ${color} mr-3 flex items-center justify-center`}>
          <Icon className="h-2.5 w-2.5 text-white" />
        </div>
        <span className="text-sm font-medium">{name}</span>
      </div>
      <Switch
        checked={active}
        onCheckedChange={() => onToggle(id)}
        className="ml-2"
      />
    </div>
  );
};

export default LayerToggle;