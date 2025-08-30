import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { HydrogenSite } from "../data/mockData";
import { mockHydrogenSites } from '../data/mockData';
import { 
  X, 
  MapPin, 
  Zap, 
  Factory, 
  Fuel, 
  Building2,
  Calendar,
  User,
  Settings,
  Leaf,
  ExternalLink
} from "lucide-react";

interface MarkerInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  marker: HydrogenSite | null;
}

const MarkerInfoModal = ({ isOpen, onClose, marker }: MarkerInfoModalProps) => {
  if (!marker) return null;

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

  const Icon = getTypeIcon(marker.type);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <div className={`p-2 rounded-lg ${getTypeColor(marker.type)} mr-3`}>
              <Icon className="h-5 w-5" />
            </div>
            {marker.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Basic Info */}
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 text-sm font-medium rounded-md border ${getStatusBadge(marker.status)}`}>
              {marker.status.charAt(0).toUpperCase() + marker.status.slice(1)}
            </span>
            <span className="text-sm text-muted-foreground capitalize">
              {marker.type.replace('_', ' ')} Site
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-semibold mb-2 flex items-center">
              <Settings className="h-4 w-4 mr-2 text-primary" />
              Description
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              {marker.details.description}
            </p>
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <Zap className="h-4 w-4 mr-2 text-primary" />
                Technical Specifications
              </h4>
              <div className="space-y-2">
                {marker.capacity && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="font-medium">{marker.capacity}</span>
                  </div>
                )}
                {marker.details.technology && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Technology:</span>
                    <span className="font-medium">{marker.details.technology}</span>
                  </div>
                )}
                {marker.details.energySource && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Energy Source:</span>
                    <span className="font-medium">{marker.details.energySource}</span>
                  </div>
                )}
                {marker.details.outputCapacity && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Output:</span>
                    <span className="font-medium">{marker.details.outputCapacity}</span>
                  </div>
                )}
                {marker.details.storageCapacity && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Storage:</span>
                    <span className="font-medium">{marker.details.storageCapacity}</span>
                  </div>
                )}
                {marker.details.demandType && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Demand Type:</span>
                    <span className="font-medium">{marker.details.demandType}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <User className="h-4 w-4 mr-2 text-primary" />
                Project Information
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Operator:</span>
                  <span className="font-medium">{marker.details.operator}</span>
                </div>
                {marker.details.yearBuilt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Year Built:</span>
                    <span className="font-medium">{marker.details.yearBuilt}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location:</span>
                  <span className="font-medium">
                    {marker.lat.toFixed(4)}, {marker.lng.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Environmental Impact */}
          {marker.type === 'renewable' && (
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <Leaf className="h-4 w-4 mr-2 text-green-600" />
                Environmental Impact
              </h4>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-green-800">Zero Emissions</div>
                    <div className="text-green-600">During Operation</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-green-800">Renewable</div>
                    <div className="text-green-600">Energy Source</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-green-800">Clean H₂</div>
                    <div className="text-green-600">Production</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
{/* Action Buttons */}
<div className="flex gap-3 pt-4 border-t border-border">
  <a
    href={marker.url || '#'} // use the current marker's URL
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1"
  >
    <Button variant="outline" className="w-full">
      <MapPin className="h-4 w-4 mr-2" />
      View on Map
    </Button>
  </a>


</div>

            <Button variant="outline" className="flex-1">
              <ExternalLink className="h-4 w-4 mr-2" />
              More Details
            </Button>
            <Button onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MarkerInfoModal;