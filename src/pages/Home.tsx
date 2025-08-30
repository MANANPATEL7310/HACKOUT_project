import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import StatsCard from "../components/StatsCard";
import heroImage from "../assets/wind.jpeg";
import { 
  Zap, 
  Factory, 
  Fuel, 
  BarChart3,
  ArrowRight,
  Play
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Active Plants",
      value: "142",
      change: "+12%",
      icon: Factory,
      trend: "up" as const
    },
    {
      title: "Total Capacity",
      value: "2.4 GW",
      change: "+8%",
      icon: Zap,
      trend: "up" as const
    },
    {
      title: "Storage Hubs",
      value: "68",
      change: "+5%",
      icon: Fuel,
      trend: "up" as const
    },
    {
      title: "Pipeline Length",
      value: "1,247 km",
      change: "+15%",
      icon: BarChart3,
      trend: "up" as const
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-glow overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Hydrogen ecosystem infrastructure" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                Hydrogen
                <span className="block text-primary-glow">Ecosystem</span>
                <span className="block">Dashboard</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Advanced mapping and analysis platform for hydrogen infrastructure 
                development, renewable energy integration, and sustainable energy planning.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                  className="hero-button group"
                  size="lg"
                >
                  Explore Dashboard
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>

              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-glow/20 to-transparent rounded-2xl blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <h3 className="text-xl font-semibold text-primary-foreground mb-6">
                    Platform Features
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center text-primary-foreground/90">
                      <div className="w-2 h-2 bg-primary-glow rounded-full mr-3"></div>
                      Interactive infrastructure mapping
                    </div>
                    <div className="flex items-center text-primary-foreground/90">
                      <div className="w-2 h-2 bg-primary-glow rounded-full mr-3"></div>
                      Real-time capacity monitoring
                    </div>
                    <div className="flex items-center text-primary-foreground/90">
                      <div className="w-2 h-2 bg-primary-glow rounded-full mr-3"></div>
                      Advanced filtering and analysis
                    </div>
                    <div className="flex items-center text-primary-foreground/90">
                      <div className="w-2 h-2 bg-primary-glow rounded-full mr-3"></div>
                      Renewable energy integration
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Platform Overview
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-time insights into the hydrogen ecosystem across renewable energy, 
              production, storage, and distribution infrastructure.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatsCard 
                key={index}
                {...stat}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Discover hydrogen infrastructure opportunities and analyze 
            renewable energy integration potential in your region.
          </p>
          <Button 
            onClick={() => navigate('/dashboard')}
            className="hero-button"
            size="lg"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;