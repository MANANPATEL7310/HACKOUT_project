import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { filterOptions } from "../data/mockData";
import { Filter, X } from "lucide-react";

interface SidebarFiltersProps {
  filters: {
    type: string;
    status: string;
    capacity: string;
    cost: number[];
  };
  onFiltersChange: (filters: any) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
}

const SidebarFilters = ({ 
  filters, 
  onFiltersChange, 
  onApplyFilters, 
  onClearFilters 
}: SidebarFiltersProps) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleApply = () => {
    onApplyFilters();
  };

  const handleClear = () => {
    const defaultFilters = {
      type: 'all',
      status: 'all',
      capacity: 'all',
      cost: [0, 100]
    };
    setLocalFilters(defaultFilters);
    onFiltersChange(defaultFilters);
    onClearFilters();
  };

  return (
    <div className="sidebar-container w-80">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Filter className="h-5 w-5 text-primary mr-2" />
          <h2 className="text-lg font-semibold">Filters</h2>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleClear}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>

      <div className="space-y-6">
        {/* Site Type Filter */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Site Type</Label>
          <Select 
            value={localFilters.type} 
            onValueChange={(value) => handleFilterChange('type', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.types.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Status Filter */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Project Status</Label>
          <Select 
            value={localFilters.status} 
            onValueChange={(value) => handleFilterChange('status', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.status.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Capacity Filter */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Capacity Range</Label>
          <Select 
            value={localFilters.capacity} 
            onValueChange={(value) => handleFilterChange('capacity', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select capacity" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.capacity.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Cost Range Slider */}
        <div>
          <Label className="text-sm font-medium mb-2 block">
            Investment Level: ${localFilters.cost[0]}M - ${localFilters.cost[1]}M
          </Label>
          <Slider
            value={localFilters.cost}
            onValueChange={(value) => handleFilterChange('cost', value)}
            max={500}
            min={0}
            step={10}
            className="w-full"
          />
        </div>

        {/* Environmental Impact */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Environmental Criteria</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="renewable-only" 
                className="rounded border-border"
                defaultChecked={true}
              />
              <label htmlFor="renewable-only" className="text-sm text-muted-foreground">
                Renewable Energy Only
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="low-emissions" 
                className="rounded border-border"
                defaultChecked={false}
              />
              <label htmlFor="low-emissions" className="text-sm text-muted-foreground">
                Low Emissions (&lt;2kg CO₂/kg H₂)
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="water-efficient" 
                className="rounded border-border"
                defaultChecked={false}
              />
              <label htmlFor="water-efficient" className="text-sm text-muted-foreground">
                Water Efficient
              </label>
            </div>
          </div>
        </div>

        {/* Regulatory Compliance */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Regulatory Status</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="permit-approved" 
                className="rounded border-border"
                defaultChecked={true}
              />
              <label htmlFor="permit-approved" className="text-sm text-muted-foreground">
                Permits Approved
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="checkbox" 
                id="incentive-eligible" 
                className="rounded border-border"
                defaultChecked={false}
              />
              <label htmlFor="incentive-eligible" className="text-sm text-muted-foreground">
                Incentive Eligible
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Filters Button */}
      <div className="mt-8 pt-6 border-t border-border">
        <Button 
          onClick={handleApply}
          className="w-full hero-button"
          size="lg"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default SidebarFilters;