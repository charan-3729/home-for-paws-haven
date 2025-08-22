import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Calendar, Filter } from "lucide-react";
import Navigation from "@/components/Navigation";
import dog1 from "@/assets/dog-1.jpg";
import dog2 from "@/assets/dog-2.jpg";
import dog3 from "@/assets/dog-3.jpg";
import dog4 from "@/assets/dog-4.jpg";
import dog5 from "@/assets/dog-5.jpg";
import dog6 from "@/assets/dog-6.jpg";
import heroDog from "@/assets/hero-dog.jpg";

interface Dog {
  id: number;
  name: string;
  age: string;
  gender: "Male" | "Female";
  size: "Small" | "Medium" | "Large";
  breed: string;
  location: string;
  description: string;
  medicalNotes: string;
  status: "Available" | "Reserved" | "Adopted";
  images: string[];
  rescueDate: string;
}

const mockDogs: Dog[] = [
  {
    id: 1,
    name: "Luna",
    age: "2 years",
    gender: "Female",
    size: "Medium",
    breed: "Mixed Breed",
    location: "Downtown area",
    description: "Luna is a sweet and gentle dog who loves belly rubs and playing fetch. She's great with children and other dogs.",
    medicalNotes: "Fully vaccinated, spayed, microchipped",
    status: "Available",
    images: [dog1, dog2],
    rescueDate: "2024-01-15"
  },
  {
    id: 2,
    name: "Max",
    age: "4 years",
    gender: "Male",
    size: "Large",
    breed: "German Shepherd Mix",
    location: "Industrial district",
    description: "Max is a loyal and protective companion. He's well-trained and would make an excellent guard dog for the right family.",
    medicalNotes: "Fully vaccinated, neutered, heartworm negative",
    status: "Available",
    images: [heroDog, dog3],
    rescueDate: "2024-02-03"
  },
  {
    id: 3,
    name: "Bella",
    age: "1 year",
    gender: "Female",
    size: "Small",
    breed: "Terrier Mix",
    location: "Residential area",
    description: "Bella is an energetic puppy who loves to play and explore. She's learning basic commands and is very food motivated.",
    medicalNotes: "Vaccinated, spayed, needs final booster shots",
    status: "Reserved",
    images: [dog3, dog1],
    rescueDate: "2024-02-20"
  },
  {
    id: 4,
    name: "Charlie",
    age: "6 years",
    gender: "Male",
    size: "Medium",
    breed: "Labrador Mix",
    location: "Park area",
    description: "Charlie is a calm senior dog who enjoys peaceful walks and cozy naps. Perfect for someone looking for a gentle companion.",
    medicalNotes: "Fully vaccinated, neutered, mild arthritis managed with medication",
    status: "Available",
    images: [dog4, dog5],
    rescueDate: "2024-01-28"
  },
  {
    id: 5,
    name: "Ruby",
    age: "3 years",
    gender: "Female",
    size: "Medium",
    breed: "Golden Retriever Mix",
    location: "Suburban area",
    description: "Ruby is a playful and friendly dog who loves water and playing fetch. She's great with kids and very social.",
    medicalNotes: "Fully vaccinated, spayed, microchipped",
    status: "Available",
    images: [dog5, dog6],
    rescueDate: "2024-02-10"
  },
  {
    id: 6,
    name: "Rocky",
    age: "5 years",
    gender: "Male",
    size: "Large",
    breed: "Husky Mix",
    location: "Mountain area",
    description: "Rocky is an active dog who loves hiking and outdoor adventures. He needs an experienced owner who can provide plenty of exercise.",
    medicalNotes: "Fully vaccinated, neutered, hip x-rays clear",
    status: "Available",
    images: [dog6, heroDog],
    rescueDate: "2024-01-20"
  }
];

export default function AdoptableDogs() {
  const [dogs] = useState<Dog[]>(mockDogs);
  const [filteredDogs, setFilteredDogs] = useState<Dog[]>(mockDogs);
  const [filters, setFilters] = useState({
    size: "",
    gender: "",
    status: "",
    search: ""
  });

  const applyFilters = () => {
    let filtered = dogs;

    if (filters.size) {
      filtered = filtered.filter(dog => dog.size === filters.size);
    }

    if (filters.gender) {
      filtered = filtered.filter(dog => dog.gender === filters.gender);
    }

    if (filters.status) {
      filtered = filtered.filter(dog => dog.status === filters.status);
    }

    if (filters.search) {
      filtered = filtered.filter(dog => 
        dog.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        dog.breed.toLowerCase().includes(filters.search.toLowerCase()) ||
        dog.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredDogs(filtered);
  };

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Apply filters immediately
    let filtered = dogs;

    if (newFilters.size) {
      filtered = filtered.filter(dog => dog.size === newFilters.size);
    }

    if (newFilters.gender) {
      filtered = filtered.filter(dog => dog.gender === newFilters.gender);
    }

    if (newFilters.status) {
      filtered = filtered.filter(dog => dog.status === newFilters.status);
    }

    if (newFilters.search) {
      filtered = filtered.filter(dog => 
        dog.name.toLowerCase().includes(newFilters.search.toLowerCase()) ||
        dog.breed.toLowerCase().includes(newFilters.search.toLowerCase()) ||
        dog.description.toLowerCase().includes(newFilters.search.toLowerCase())
      );
    }

    setFilteredDogs(filtered);
  };

  const getStatusColor = (status: Dog["status"]) => {
    switch (status) {
      case "Available": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "Reserved": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      case "Adopted": return "bg-gray-100 text-gray-800 hover:bg-gray-200";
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
            Find Your Perfect Companion
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            These amazing dogs are looking for their forever homes. Each one has been rescued, 
            rehabilitated, and is ready to bring joy to a loving family.
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8 shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filter Dogs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <Input
                placeholder="Search by name or breed..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
              />
              
              <select
                value={filters.size}
                onChange={(e) => handleFilterChange("size", e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">All Sizes</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
              </select>

              <select
                value={filters.gender}
                onChange={(e) => handleFilterChange("gender", e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="">All Status</option>
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Adopted">Adopted</option>
              </select>

              <Button 
                onClick={() => {
                  setFilters({ size: "", gender: "", status: "", search: "" });
                  setFilteredDogs(dogs);
                }}
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <p className="text-muted-foreground mb-6">
          Showing {filteredDogs.length} of {dogs.length} dogs
        </p>

        {/* Dogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDogs.map((dog) => (
            <Card key={dog.id} className="overflow-hidden shadow-elegant border-0 bg-white/95 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
              <div className="aspect-square bg-muted relative overflow-hidden">
                <img 
                  src={dog.images[0]} 
                  alt={dog.name}
                  className="w-full h-full object-cover"
                />
                <Badge className={`absolute top-3 right-3 ${getStatusColor(dog.status)}`}>
                  {dog.status}
                </Badge>
              </div>
              
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{dog.name}</CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-1">
                      <span>{dog.breed}</span>
                      <span>{dog.age}</span>
                      <span>{dog.gender}</span>
                    </CardDescription>
                  </div>
                  <Badge variant="outline">{dog.size}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  Rescued from {dog.location}
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Rescued on {new Date(dog.rescueDate).toLocaleDateString()}
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3">
                  {dog.description}
                </p>

                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Medical Status:</p>
                  <p className="text-sm">{dog.medicalNotes}</p>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1"
                    disabled={dog.status !== "Available"}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    {dog.status === "Available" ? "Apply to Adopt" : dog.status}
                  </Button>
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No dogs match your current filters. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}