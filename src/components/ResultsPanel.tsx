import { useState } from "react";
import { HydrogenSite } from "../data/mockData";
import { 
  MapPin, 
  Zap, 
  Factory, 
  Fuel, 
  Building2,
  Calendar,
  User,
  ChevronRight
} from "lucide-react";

interface ResultsPanelProps {
  sites: HydrogenSite[];
  onSiteClick: (site: HydrogenSite) => void;
  selectedSite?: string;
}

const ResultsPanel = ({ sites, onSiteClick, selectedSite }: ResultsPanelProps) => {
  const [sortBy, setSortBy] = useState<'name' | 'capacity' | 'type'>('name');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'renewable': return Factory;
      case 'storage': return Fuel;
      case 'demand': return Building2;
      case 'pipeline': return MapPin;
      default: return Zap;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'renewable': return 'marker-renewable';
      case 'storage': return 'marker-storage';
      case 'demand': return 'marker-demand';
      case 'pipeline': return 'marker-pipeline';
      default: return 'bg-muted';
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      operational: 'bg-green-100 text-green-800 border-green-200',
      construction: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      planned: 'bg-blue-100 text-blue-800 border-blue-200'
    };
    
    return styles[status as keyof typeof styles] || styles.planned;
  };

  const sortedSites = [...sites].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'capacity':
        // Extract numeric value for sorting
        const getCapacityValue = (capacity?: string) => {
          if (!capacity) return 0;
          const match = capacity.match(/(\d+)/);
          return match ? parseInt(match[1]) : 0;
        };
        return getCapacityValue(b.capacity) - getCapacityValue(a.capacity);
      case 'type':
        return a.type.localeCompare(b.type);
      default:
        return 0;
    }
  });

  return (
    <div className="w-96 bg-card border-l border-border h-full overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">
            Recommended Sites
          </h3>
          <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
            {sites.length} results
          </span>
        </div>
        
        {/* Sort Options */}
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('name')}
            className={`filter-button text-xs ${sortBy === 'name' ? 'filter-button-active' : ''}`}
          >
            Name
          </button>
          <button
            onClick={() => setSortBy('capacity')}
            className={`filter-button text-xs ${sortBy === 'capacity' ? 'filter-button-active' : ''}`}
          >
            Capacity
          </button>
          <button
            onClick={() => setSortBy('type')}
            className={`filter-button text-xs ${sortBy === 'type' ? 'filter-button-active' : ''}`}
          >
            Type
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="p-4 space-y-4">
        {sortedSites.length === 0 ? (
          <div className="text-center py-8">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No sites match your current filters
            </p>
          </div>
        ) : (
          sortedSites.map((site) => {
            const Icon = getTypeIcon(site.type);
            const isSelected = selectedSite === site.id;
            
            return (
              <div
                key={site.id}
                className={`dashboard-card cursor-pointer transition-[var(--transition-smooth)] ${
                  isSelected 
                    ? 'ring-2 ring-primary bg-primary/5' 
                    : 'hover:shadow-[var(--shadow-hover)]'
                }`}
                onClick={() => onSiteClick(site)}
              >
                {/* Site Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${getTypeColor(site.type)} mr-3`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">
                        {site.name}
                      </h4>
                      <p className="text-sm text-muted-foreground capitalize">
                        {site.type.replace('_', ' ')} Site
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>

                {/* Site Details */}
                <div className="space-y-2">
                  {site.capacity && (
                    <div className="flex items-center text-sm">
                      <Zap className="h-3 w-3 text-muted-foreground mr-2" />
                      <span className="text-muted-foreground">Capacity:</span>
                      <span className="ml-1 font-medium">{site.capacity}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center text-sm">
                    <User className="h-3 w-3 text-muted-foreground mr-2" />
                    <span className="text-muted-foreground">Operator:</span>
                    <span className="ml-1 font-medium truncate">
                      {site.details.operator}
                    </span>
                  </div>

                  {site.details.yearBuilt && (
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 text-muted-foreground mr-2" />
                      <span className="text-muted-foreground">Built:</span>
                      <span className="ml-1 font-medium">{site.details.yearBuilt}</span>
                    </div>
                  )}
                </div>

                {/* Status Badge */}
                <div className="mt-3 flex justify-between items-center">
                  <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getStatusBadge(site.status)}`}>
                    {site.status.charAt(0).toUpperCase() + site.status.slice(1)}
                  </span>
                  
                  {isSelected && (
                    <span className="text-xs text-primary font-medium">
                      Selected
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ResultsPanel;