import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";

interface Story {
  id: number;
  title: string;
  dogName: string;
  location: string;
  rescueDate: string;
  adoptionDate?: string;
  beforeImage: string;
  afterImage: string;
  story: string;
  outcome: "Adopted" | "In Care" | "Fostered";
  adopter?: {
    name: string;
    testimonial: string;
  };
}

const rescueStories: Story[] = [
  {
    id: 1,
    title: "From Abandoned to Beloved",
    dogName: "Milo",
    location: "Industrial Area, Hyderabad, Telangana",
    rescueDate: "2024-01-15",
    adoptionDate: "2024-02-28",
    beforeImage: "/lovable-uploads/82f96111-5c9f-4e85-8bf9-4d86c5be0fd6.png",
    afterImage: "/lovable-uploads/d09e19e9-2d42-41cd-bc66-b57f5467adf9.png",
    story: "Milo was found severely malnourished and scared in an abandoned warehouse. He had been living on scraps and was afraid of human contact. After weeks of patient care, nutritious meals, and gentle socialization, Milo transformed into a confident, loving companion. His rehabilitation included medical treatment for skin conditions and intensive behavioral therapy to help him trust humans again.",
    outcome: "Adopted",
    adopter: {
      name: "Sarah Johnson",
      testimonial: "Milo has brought so much joy to our family. It's hard to believe he's the same scared dog from the rescue photos. He now loves belly rubs and playing in our backyard!"
    }
  },
  {
    id: 2,
    title: "A Mother's Second Chance",
    dogName: "Bella",
    location: "Secunderabad, Telangana",
    rescueDate: "2024-02-03",
    adoptionDate: "2024-03-15",
    beforeImage: "/lovable-uploads/d09e19e9-2d42-41cd-bc66-b57f5467adf9.png",
    afterImage: "/lovable-uploads/82f96111-5c9f-4e85-8bf9-4d86c5be0fd6.png",
    story: "Bella was rescued while pregnant and living under a bridge during winter. She was weak, cold, and desperately needed medical attention. Our team provided a warm, safe space where she gave birth to six healthy puppies. After raising her babies and ensuring they all found homes, Bella was ready for her own fresh start. She's now a cherished family member who loves car rides and swimming.",
    outcome: "Adopted",
    adopter: {
      name: "The Martinez Family",
      testimonial: "Bella is the perfect addition to our family. She's gentle with our kids and has taught us all about resilience and love."
    }
  },
  {
    id: 3,
    title: "Road to Recovery",
    dogName: "Charlie",
    location: "Outer Ring Road, Hyderabad",
    rescueDate: "2024-02-20",
    beforeImage: "/lovable-uploads/82f96111-5c9f-4e85-8bf9-4d86c5be0fd6.png",
    afterImage: "/lovable-uploads/d09e19e9-2d42-41cd-bc66-b57f5467adf9.png",
    story: "Charlie was hit by a car and left with a broken leg and multiple injuries. A good Samaritan called our emergency line, and we rushed him to the vet. After surgery and months of physical therapy, Charlie not only recovered but thrived. He's currently in foster care, building strength and learning to trust again. His foster family says he's made incredible progress and is almost ready for adoption.",
    outcome: "Fostered"
  },
  {
    id: 4,
    title: "The Gentle Giant",
    dogName: "Max",
    location: "Construction Site, Warangal, Telangana",
    rescueDate: "2024-01-28",
    adoptionDate: "2024-02-14",
    beforeImage: "/lovable-uploads/d09e19e9-2d42-41cd-bc66-b57f5467adf9.png",
    afterImage: "/lovable-uploads/82f96111-5c9f-4e85-8bf9-4d86c5be0fd6.png",
    story: "Max, a large rescue dog, was found chained at an abandoned construction site. Despite his size and initial wariness, our team discovered he was incredibly gentle and just needed love and proper care. After medical treatment and socialization training, Max proved to be excellent with children and other animals. He found his perfect match with a family who has a large yard and two young children.",
    outcome: "Adopted",
    adopter: {
      name: "David and Lisa Chen",
      testimonial: "Max is our gentle giant. He's incredibly patient with our kids and has become their loyal protector and best friend."
    }
  }
];

export default function RescueStories() {
  const getOutcomeColor = (outcome: Story["outcome"]) => {
    switch (outcome) {
      case "Adopted": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "Fostered": return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "In Care": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Rescue Success Stories
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every rescue tells a story of hope, healing, and second chances. These are the heartwarming 
            journeys of dogs who found their way from the streets to loving forever homes.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Dogs Rescued", value: "127", period: "This Year" },
            { label: "Successful Adoptions", value: "94", period: "This Year" },
            { label: "In Foster Care", value: "18", period: "Currently" },
            { label: "Medical Treatments", value: "203", period: "This Year" }
          ].map((stat, index) => (
            <Card key={index} className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="font-medium text-sm">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.period}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stories */}
        <div className="space-y-8">
          {rescueStories.map((story) => (
            <Card key={story.id} className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-3">
                {/* Images */}
                <div className="lg:col-span-1 grid grid-cols-2 lg:grid-cols-1">
                  <div className="aspect-square relative">
                    <img 
                      src={story.beforeImage} 
                      alt={`${story.dogName} before rescue`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Before
                      </Badge>
                    </div>
                  </div>
                  <div className="aspect-square relative">
                    <img 
                      src={story.afterImage} 
                      alt={`${story.dogName} after rescue`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        After
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <CardTitle className="text-xl">{story.title}</CardTitle>
                        <CardDescription className="text-lg font-medium text-primary">
                          {story.dogName}'s Journey
                        </CardDescription>
                      </div>
                      <Badge className={getOutcomeColor(story.outcome)}>
                        {story.outcome}
                      </Badge>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        Found at {story.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Rescued {new Date(story.rescueDate).toLocaleDateString()}
                      </div>
                      {story.adoptionDate && (
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          Adopted {new Date(story.adoptionDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {story.story}
                    </p>

                    {story.adopter && (
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          From {story.adopter.name}:
                        </h4>
                        <p className="text-sm text-muted-foreground italic">
                          "{story.adopter.testimonial}"
                        </p>
                      </div>
                    )}

                    {story.outcome === "Fostered" && (
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>{story.dogName} is currently in foster care</strong> and will be ready for adoption soon. 
                          Contact us if you're interested in meeting this wonderful dog!
                        </p>
                      </div>
                    )}

                    {story.outcome === "In Care" && (
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <p className="text-sm text-yellow-800">
                          <strong>{story.dogName} is still in our care</strong> and receiving the medical attention 
                          and rehabilitation needed for a full recovery.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="shadow-elegant border-0 bg-gradient-primary text-white">
            <CardContent className="pt-8 pb-8">
              <h2 className="text-2xl font-bold mb-4">Be Part of the Next Success Story</h2>
              <p className="text-lg mb-6 opacity-90">
                Every donation and adoption helps us rescue more dogs and give them the second chance they deserve.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Adopt a Dog
                </button>
                <button className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-lg font-medium hover:bg-white/20 transition-colors">
                  Make a Donation
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}