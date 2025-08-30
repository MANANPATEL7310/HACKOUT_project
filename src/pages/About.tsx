import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import diagramImage from "../assets/H-diagram.png";
import { 
  Zap, 
  Users, 
  Target, 
  Award,
  ArrowRight,
  Linkedin,
  Mail,
  Globe,
  Wind,
  Factory,
  Fuel,
  Building2
} from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Lead Energy Engineer",
      description: "15+ years in renewable energy systems and hydrogen infrastructure development.",
      icon: Zap
    },
    {
      name: "Marcus Rodriguez",
      role: "GIS Technology Director",
      description: "Expert in geospatial analysis and infrastructure mapping systems.",
      icon: Globe
    },
    {
      name: "Dr. Emily Watson",
      role: "Environmental Scientist",
      description: "Specialist in sustainable energy transitions and environmental impact assessment.",
      icon: Wind
    },
    {
      name: "David Kim",
      role: "Data Analytics Lead",
      description: "Advanced analytics and machine learning for energy infrastructure optimization.",
      icon: Target
    }
  ];

  const milestones = [
    {
      year: "2021",
      title: "Platform Launch",
      description: "Initial hydrogen infrastructure mapping platform developed."
    },
    {
      year: "2022",
      title: "50+ Projects Mapped",
      description: "Expanded to cover major hydrogen projects across North America."
    },
    {
      year: "2023",
      title: "AI Integration",
      description: "Added machine learning for optimal site recommendations."
    },
    {
      year: "2024",
      title: "Global Expansion",
      description: "Platform now covers hydrogen infrastructure worldwide."
    }
  ];

  const ecosystemSteps = [
    {
      icon: Wind,
      title: "Renewable Energy",
      description: "Wind, solar, and other renewable sources power electrolysis processes."
    },
    {
      icon: Factory,
      title: "Hydrogen Production",
      description: "Electrolysis facilities convert renewable electricity into clean hydrogen."
    },
    {
      icon: Fuel,
      title: "Storage & Transport",
      description: "Compressed or liquid hydrogen is stored and transported via pipelines."
    },
    {
      icon: Building2,
      title: "End Use Applications",
      description: "Industrial processes, transportation, and power generation utilize clean hydrogen."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/90 to-primary-glow/80 overflow-hidden">
        <div className="absolute inset-0 opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6">
              About Our
              <span className="block text-primary-glow">Hydrogen Platform</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              We're building the future of clean energy infrastructure through advanced 
              mapping, analysis, and optimization of hydrogen ecosystem development.
            </p>
            <Button 
              onClick={() => navigate('/dashboard')}
              className="hero-button"
              size="lg"
            >
              Explore Platform
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="dashboard-card text-center">
              <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                Accelerate the global transition to clean hydrogen energy by providing 
                comprehensive infrastructure mapping and analytics tools.
              </p>
            </div>

            <div className="dashboard-card text-center">
              <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                A world powered by clean hydrogen, where sustainable energy infrastructure 
                is optimally planned and efficiently deployed.
              </p>
            </div>

            <div className="dashboard-card text-center">
              <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Our Impact</h3>
              <p className="text-muted-foreground">
                Supporting 500+ infrastructure projects worldwide, contributing to 
                reduced emissions and sustainable energy development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hydrogen Ecosystem Diagram */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              The Hydrogen Ecosystem
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Understanding the complete hydrogen value chain from renewable energy 
              production to end-use applications.
            </p>
          </div>

          <div className="mb-12">
            <img 
              src={diagramImage}
              alt="Hydrogen ecosystem flow diagram"
              className="w-full rounded-xl shadow-lg border border-border"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative mb-4">
                    <div className="p-4 bg-primary/10 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{step.title}</h4>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

 

     
      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <Users className="h-12 w-12 text-primary-foreground mr-4" />
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
              Join the Energy Transition
            </h2>
          </div>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Be part of the clean hydrogen revolution. Explore our platform and 
            discover opportunities in sustainable energy infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/dashboard')}
              variant="secondary"
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
            >
              Start Exploring
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-white text-primary-foreground hover:bg-white/10"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;