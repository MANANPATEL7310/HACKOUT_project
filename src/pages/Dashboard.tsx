import { useState, useMemo } from "react";
import SidebarFilters from "../components/SidebarFilters";
import FilterPresets from "../components/FilterPresets";
import ResultsPanel from "../components/ResultsPanel";
import { mockHydrogenSites, HydrogenSite } from "../data/mockData";
import { MapPin, Layers, Zap, Factory, Fuel, Building2 } from "lucide-react";

interface DashboardProps {
  onMarkerClick: (marker: HydrogenSite) => void;
}

const Dashboard = ({ onMarkerClick }: DashboardProps) => {
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'all',
    capacity: 'all',
    cost: [0, 100]
  });
  const [activePreset, setActivePreset] = useState<string | undefined>();
  const [selectedSite, setSelectedSite] = useState<string | undefined>();

  // Filter sites based on current filters
  const filteredSites = useMemo(() => {
    return mockHydrogenSites.filter(site => {
      // Type filter
      if (filters.type !== 'all' && site.type !== filters.type) {
        return false;
      }
      
      // Status filter
      if (filters.status !== 'all' && site.status !== filters.status) {
        return false;
      }
      
      // Capacity filter
      if (filters.capacity !== 'all') {
        const capacityValue = site.capacity ? parseInt(site.capacity.match(/\d+/)?.[0] || '0') : 0;
        switch (filters.capacity) {
          case 'small':
            if (capacityValue >= 50) return false;
            break;
          case 'medium':
            if (capacityValue < 50 || capacityValue > 150) return false;
            break;
          case 'large':
            if (capacityValue <= 150) return false;
            break;
        }
      }
      
      return true;
    });
  }, [filters]);

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
    setActivePreset(undefined);
  };

  const handlePresetSelect = (preset: any) => {
    setFilters(preset.filters);
    setActivePreset(preset.id);
  };

  const handleSiteClick = (site: HydrogenSite) => {
    setSelectedSite(site.id);
    onMarkerClick(site);
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'renewable': return Factory;
      case 'storage': return Fuel;
      case 'demand': return Building2;
      case 'pipeline': return MapPin;
      default: return Zap;
    }
  };

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'renewable': return 'marker-renewable';
      case 'storage': return 'marker-storage';
      case 'demand': return 'marker-demand';
      case 'pipeline': return 'marker-pipeline';
      default: return 'bg-primary';
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar Filters */}
      <SidebarFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onApplyFilters={() => {}}
        onClearFilters={() => setActivePreset(undefined)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Filter Presets */}
        <div className="p-6 bg-background border-b border-border">
          <FilterPresets
            onPresetSelect={handlePresetSelect}
            activePreset={activePreset}
          />
        </div>

        {/* Map and Results */}
        <div className="flex-1 flex">
          {/* Map Container */}
          <div className="flex-1 p-6">
            <div className="map-container">
              {/* Map Header */}
              <div className="absolute top-4 left-4 z-10 bg-card rounded-lg shadow-md p-4">
                <div className="flex items-center mb-2">
                  <Layers className="h-5 w-5 text-primary mr-2" />
                  <span className="font-semibold">Hydrogen Infrastructure Map</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {filteredSites.length} sites found
                </p>
              </div>

              {/* Map Legend */}
              <div className="absolute bottom-4 left-4 z-10 bg-card rounded-lg shadow-md p-4">
                <h4 className="font-semibold mb-3 text-sm">Legend</h4>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <div className="w-3 h-3 rounded-full marker-renewable mr-2"></div>
                    <span>Renewable Production</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-3 h-3 rounded-full marker-storage mr-2"></div>
                    <span>Storage Facilities</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-3 h-3 rounded-full marker-demand mr-2"></div>
                    <span>Demand Centers</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <div className="w-3 h-3 rounded-full marker-pipeline mr-2"></div>
                    <span>Pipeline Infrastructure</span>
                  </div>
                </div>
              </div>

              {/* Simulated Map with Markers */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
                <div className="relative w-full h-full">
                  {/* Background Grid */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-12 grid-rows-8 h-full">
                      {[...Array(96)].map((_, i) => (
                        <div key={i} className="border border-muted-foreground"></div>
                      ))}
                    </div>
                  </div>

                  {/* Site Markers */}
                  {filteredSites.map((site, index) => {
                    const Icon = getMarkerIcon(site.type);
                    const colorClass = getMarkerColor(site.type);
                    const isSelected = selectedSite === site.id;
                    
                    // Position markers in a grid-like pattern for demo
                    const col = (index % 6) + 3;
                    const row = Math.floor(index / 6) + 2;
                    const left = (col / 12) * 100;
                    const top = (row / 8) * 100;

                    return (
                      <div
                        key={site.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-[var(--transition-smooth)] hover:scale-110 ${
                          isSelected ? 'scale-125 z-20' : 'z-10'
                        }`}
                        style={{ left: `${left}%`, top: `${top}%` }}
                        onClick={() => handleSiteClick(site)}
                      >
                        <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center shadow-lg ${
                          isSelected ? 'ring-4 ring-primary/50' : ''
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        
                        {/* Marker Label */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 px-2 py-1 bg-card rounded shadow-md text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                          {site.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <button className="p-2 bg-card rounded shadow-md hover:bg-secondary transition-[var(--transition-smooth)]">
                  <span className="text-lg font-bold">+</span>
                </button>
                <button className="p-2 bg-card rounded shadow-md hover:bg-secondary transition-[var(--transition-smooth)]">
                  <span className="text-lg font-bold">−</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <ResultsPanel
            sites={filteredSites}
            onSiteClick={handleSiteClick}
            selectedSite={selectedSite}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;