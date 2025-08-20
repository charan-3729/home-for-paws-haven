import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, MapPin, DollarSign } from "lucide-react";
import heroImage from "@/assets/hero-dog.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              From the Streets
            </span>
            <br />
            <span className="text-foreground">to Safe Homes</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Every street dog deserves a second chance. We rescue, rehabilitate, and rehome 
            abandoned dogs, giving them the love and care they need to find their forever families.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="lg" asChild>
              <Link to="/adopt" className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Adopt a Dog
              </Link>
            </Button>
            
            <Button variant="accent" size="lg" asChild>
              <Link to="/report" className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Report a Stray
              </Link>
            </Button>
            
            <Button variant="success" size="lg" asChild>
              <Link to="/donate" className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Donate to Help
              </Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="flex flex-wrap gap-8 text-center sm:text-left">
            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl font-bold text-primary">250+</div>
              <div className="text-sm text-muted-foreground">Dogs Rescued</div>
            </div>
            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl font-bold text-primary">180+</div>
              <div className="text-sm text-muted-foreground">Forever Homes</div>
            </div>
            <div className="flex-1 min-w-[120px]">
              <div className="text-3xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;