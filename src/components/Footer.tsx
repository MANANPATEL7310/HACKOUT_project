import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center mr-3">
                <span className="text-primary-foreground font-bold">H₂</span>
              </div>
              <span className="text-xl font-bold">Hydrogen Ecosystem</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Advanced mapping and analysis platform for hydrogen infrastructure 
              development and renewable energy integration.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-[var(--transition-smooth)]"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-[var(--transition-smooth)]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-[var(--transition-smooth)]"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center text-muted-foreground">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">info@hydrogeneco.com</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary transition-[var(--transition-smooth)] text-sm"
              >
                Documentation
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary transition-[var(--transition-smooth)] text-sm"
              >
                API Reference
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary transition-[var(--transition-smooth)] text-sm"
              >
                Support
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary transition-[var(--transition-smooth)] text-sm"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Hydrogen Ecosystem Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;