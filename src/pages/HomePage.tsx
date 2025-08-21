import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import PhotoGallery from "@/components/PhotoGallery";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <MissionSection />
        <PhotoGallery />
      </main>
    </div>
  );
};

export default HomePage;