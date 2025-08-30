import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Map, Layers, ZoomIn, ZoomOut, RotateCcw, MapPin, Factory, Fuel, Building2, Zap } from "lucide-react";
import MyImage from "@/assets/map.avif"; // Add your image here

interface HydrogenSite {
  id: string;
  name: string;
  type: string;
  capacity?: string;
  coordinates: { lat: number; lng: number };
}

interface MapPageProps {
  onMarkerClick: (marker: HydrogenSite) => void;
}

const MapPage = ({ onMarkerClick }: MapPageProps) => {
  const [activeLayers, setActiveLayers] = useState({
    renewable: true,
    storage: true,
    demand: true,
    pipeline: true,
    infrastructure: false,
    demand_zones: false,
  });

  const [selectedSite, setSelectedSite] = useState<string | undefined>();
  const [sites, setSites] = useState<HydrogenSite[]>([]);

  // Toggle layer
  const handleLayerToggle = (layerId: string) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerId]: !prev[layerId as keyof typeof prev],
    }));
  };

  // Marker click
  const handleSiteClick = (site: HydrogenSite) => {
    setSelectedSite(site.id);
    onMarkerClick(site);
  };

  // Get icon for marker
  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "renewable": return Factory;
      case "storage": return Fuel;
      case "demand": return Building2;
      case "pipeline": return MapPin;
      default: return Zap;
    }
  };

  // Get color for marker
  const getMarkerColor = (type: string) => {
    switch (type) {
      case "renewable": return "marker-renewable";
      case "storage": return "marker-storage";
      case "demand": return "marker-demand";
      case "pipeline": return "marker-pipeline";
      default: return "bg-primary";
    }
  };

  const layers = [
    { id: 'renewable', name: 'Renewable Production', color: 'marker-renewable', icon: Factory },
    { id: 'storage', name: 'Storage Facilities', color: 'marker-storage', icon: Fuel },
    { id: 'demand', name: 'Demand Centers', color: 'marker-demand', icon: Building2 },
    { id: 'pipeline', name: 'Pipeline Network', color: 'marker-pipeline', icon: MapPin },
    { id: 'infrastructure', name: 'Supporting Infrastructure', color: 'bg-gray-500', icon: Zap },
    { id: 'demand_zones', name: 'Demand Heat Zones', color: 'bg-red-500', icon: Building2 },
  ];

  // Check if layer is active
  const isLayerActive = (siteType: string) => activeLayers[siteType as keyof typeof activeLayers];

  // Filtered sites by active layer
  const filteredSites = sites.filter(site => isLayerActive(site.type));

  // Fetch locations from backend
  const fetchLocations = async (filters: any) => {
    try {
      const res = await fetch('http://localhost:5000/api/locations/filter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.message || 'No data found');
        setSites([]); // Clear sites if no match
        return;
      }

      const data: HydrogenSite[] = await res.json();
      setSites(data);

    } catch (err) {
      console.error(err);
      alert('Error fetching data');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Map className="h-6 w-6 text-primary mr-3" />
            <h1 className="text-xl font-semibold">Interactive Hydrogen Infrastructure Map</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {filteredSites.length} sites visible
            </span>
            <Button variant="outline" size="sm" onClick={() => fetchLocations({})}>
              <Layers className="h-4 w-4 mr-2" />
              Load All Sites
            </Button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[calc(100vh-80px)]">
        {/* Layer Controls */}
        <div className="absolute top-6 left-6 z-20 bg-card rounded-lg shadow-lg p-4 max-w-xs">
          <div className="flex items-center mb-4">
            <Layers className="h-5 w-5 text-primary mr-2" />
            <h3 className="font-semibold">Map Layers</h3>
          </div>
          <div className="flex flex-col gap-2">
            {layers.map(layer => {
              const Icon = layer.icon;
              const isActive = activeLayers[layer.id as keyof typeof activeLayers];
              return (
                <div
                  key={layer.id}
                  className={`flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-muted/10 transition-colors ${isActive ? 'bg-muted/5' : ''}`}
                  onClick={() => handleLayerToggle(layer.id)}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${layer.color}`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm">{layer.name}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() => handleLayerToggle(layer.id)}
                    className="accent-primary"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-6 right-6 z-20 flex flex-col gap-2">
          <Button variant="outline" size="sm" className="p-2"><ZoomIn className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm" className="p-2"><ZoomOut className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm" className="p-2"><RotateCcw className="h-4 w-4" /></Button>
        </div>

        {/* Fullscreen Map */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
          <div className="relative w-full h-full">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-20 grid-rows-12 h-full">
                {[...Array(240)].map((_, i) => (
                  <div key={i} className="border border-muted-foreground"></div>
                ))}
              </div>
            </div>

            {/* Center Image */}
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <img src={MyImage} alt="Center" className="w-100 h-100 object-contain opacity-80" />
            </div>

            {/* Site Markers */}
            {filteredSites.map((site, index) => {
              const Icon = getMarkerIcon(site.type);
              const colorClass = getMarkerColor(site.type);
              const isSelected = selectedSite === site.id;

              // Positioning (dummy grid for now)
              const col = (index % 10) + 2;
              const row = Math.floor(index / 10) + 2;
              const left = (col / 20) * 100;
              const top = (row / 12) * 100;

              return (
                <div
                  key={site.id}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-[var(--transition-smooth)] hover:scale-125 ${isSelected ? 'scale-150 z-30' : 'z-20'}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  onClick={() => handleSiteClick(site)}
                >
                  <div className={`w-10 h-10 rounded-full ${colorClass} flex items-center justify-center shadow-lg ${isSelected ? 'ring-4 ring-primary/50' : ''}`}>
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Marker Label */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-card rounded-lg shadow-md text-sm whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity border border-border">
                    <div className="font-medium">{site.name}</div>
                    {site.capacity && <div className="text-xs text-muted-foreground">{site.capacity}</div>}
                  </div>
                </div>
              );
            })}

            {/* Pipeline Connections (Visual Only) */}
            {activeLayers.pipeline && (
              <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--marker-pipeline))" />
                  </marker>
                </defs>
                <line x1="20%" y1="30%" x2="40%" y2="50%" stroke="hsl(var(--marker-pipeline))" strokeWidth="3" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
                <line x1="60%" y1="40%" x2="80%" y2="60%" stroke="hsl(var(--marker-pipeline))" strokeWidth="3" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
              </svg>
            )}
          </div>
        </div>

        {/* Info Panel */}
        <div className="absolute bottom-6 right-6 z-20 bg-card rounded-lg shadow-lg p-4 max-w-sm">
          <h4 className="font-semibold mb-2">Map Information</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Click markers for detailed information</p>
            <p>• Toggle layers to filter content</p>
            <p>• Dashed lines show pipeline connections</p>
            <p>• Use controls to zoom and navigate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
