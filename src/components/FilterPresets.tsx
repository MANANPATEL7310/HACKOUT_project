import { Button } from "@/components/ui/button";
import { filterPresets } from "../data/mockData";
import { Bookmark, Zap, Factory, TrendingUp, Clock } from "lucide-react";

interface FilterPresetsProps {
  onPresetSelect: (preset: any) => void;
  activePreset?: string;
}

const FilterPresets = ({ onPresetSelect, activePreset }: FilterPresetsProps) => {
  const presetIcons = {
    'operational': Zap,
    'renewable': Factory,
    'large-scale': TrendingUp,
    'under-construction': Clock
  };

  return (
    <div className="dashboard-card">
      <div className="flex items-center mb-4">
        <Bookmark className="h-5 w-5 text-primary mr-2" />
        <h3 className="text-lg font-semibold">Quick Filters</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {filterPresets.map((preset) => {
          const Icon = presetIcons[preset.id as keyof typeof presetIcons] || Bookmark;
          const isActive = activePreset === preset.id;
          
          return (
            <Button
              key={preset.id}
              variant={isActive ? "default" : "outline"}
              className={`flex flex-col items-center p-4 h-auto space-y-2 transition-[var(--transition-smooth)] ${
                isActive 
                  ? "bg-primary text-primary-foreground border-primary" 
                  : "hover:bg-secondary hover:border-primary/50"
              }`}
              onClick={() => onPresetSelect(preset)}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium text-center leading-tight">
                {preset.name}
              </span>
            </Button>
          );
        })}
      </div>
      
      <div className="mt-4 p-3 bg-accent/50 rounded-lg">
        <p className="text-sm text-muted-foreground">
          Quick filters help you find specific types of hydrogen infrastructure 
          based on common search criteria.
        </p>
      </div>
    </div>
  );
};

export default FilterPresets;