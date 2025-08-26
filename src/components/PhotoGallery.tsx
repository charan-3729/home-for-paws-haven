import dog1 from "@/assets/dog-1.jpg";
import dog2 from "@/assets/dog-2.jpg";
import dog3 from "@/assets/dog-3.jpg";
import dog4 from "@/assets/dog-4.jpg";
import dog5 from "@/assets/dog-5.jpg";
import dog6 from "@/assets/dog-6.jpg";

const PhotoGallery = () => {
const photos = [
    {
      src: "/lovable-uploads/5d0facae-aced-41e4-bf9a-85eea2911ebf.png",
      alt: "Happy rescue dog with golden fur looking hopeful",
      title: "Charlie's New Beginning"
    },
    {
      src: "/lovable-uploads/8f7237f2-0d0b-4c37-bb2f-f0a37788a265.png",
      alt: "Beautiful mixed breed dog ready for adoption",
      title: "Emergency Rescue"
    },
    {
      src: dog3,
      alt: "Family adopting a rescue dog",
      title: "Forever Family Found"
    },
    {
      src: dog4,
      alt: "Multiple rescue dogs playing together",
      title: "Happy Together"
    },
    {
      src: dog5,
      alt: "Puppy receiving veterinary care",
      title: "Medical Care"
    },
    {
      src: dog6,
      alt: "Dogs in shelter sanctuary",
      title: "Safe Haven"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See the amazing transformations and happy moments from our rescue efforts. 
            Every photo tells a story of hope, healing, and new beginnings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-soft hover:shadow-warm transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="font-semibold text-lg">{photo.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;