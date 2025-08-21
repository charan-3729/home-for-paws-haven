import { Heart, Shield, Home, Stethoscope } from "lucide-react";
import dog2 from "@/assets/dog-2.jpg";
import dog5 from "@/assets/dog-5.jpg";
import dog6 from "@/assets/dog-6.jpg";
import dog3 from "@/assets/dog-3.jpg";

const MissionSection = () => {
  const features = [
    {
      icon: Heart,
      title: "Rescue with Love",
      description: "We respond to every call about a stray or abandoned dog, providing immediate care and safety.",
      image: dog2
    },
    {
      icon: Stethoscope,
      title: "Medical Care",
      description: "Every rescued dog receives comprehensive medical treatment, vaccinations, and rehabilitation.",
      image: dog5
    },
    {
      icon: Shield,
      title: "Safe Sanctuary",
      description: "Our facility provides a secure, loving environment where dogs can heal and prepare for adoption.",
      image: dog6
    },
    {
      icon: Home,
      title: "Forever Homes",
      description: "We carefully match each dog with the perfect family, ensuring lifelong happiness for both.",
      image: dog3
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our Mission to
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Save Lives</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We believe every street dog deserves compassion, care, and a chance at happiness. 
            Our comprehensive approach ensures no dog is left behind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-lg bg-card shadow-soft hover:shadow-warm transition-all duration-300 transform hover:scale-105"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 relative -mt-8 border-4 border-card">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;