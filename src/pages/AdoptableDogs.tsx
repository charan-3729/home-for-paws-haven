import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Heart, MapPin, Calendar, Filter } from "lucide-react";
import Navigation from "@/components/Navigation";
import AdoptionApplicationForm from "@/components/AdoptionApplicationForm";
// Using direct paths to uploaded images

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
    name: "Fluffy",
    age: "3 years",
    gender: "Male",
    size: "Medium",
    breed: "Rescue Dog",
    location: "Hussain Sagar area, Hyderabad",
    description: "Fluffy is a gentle and calm dog with beautiful long fur. He loves quiet walks and is perfect for a peaceful home environment.",
    medicalNotes: "Fully vaccinated, neutered, microchipped",
    status: "Available",
    images: ["/lovable-uploads/d05e1c23-af0d-4567-baa2-6449b04bcae1.png"],
    rescueDate: "2024-01-15"
  },
  {
    id: 2,
    name: "Storm",
    age: "2 years",
    gender: "Male",
    size: "Large",
    breed: "Rescue Dog",
    location: "Gachibowli, Hyderabad",
    description: "Storm is a stunning dog with striking blue eyes. He's energetic, loyal, and would make an excellent companion for active families.",
    medicalNotes: "Fully vaccinated, neutered, heartworm negative",
    status: "Available",
    images: ["/lovable-uploads/c64e6438-bc6f-4973-b8c6-7d2d33a2f332.png"],
    rescueDate: "2024-02-03"
  },
  {
    id: 3,
    name: "Snowball",
    age: "8 months",
    gender: "Female",
    size: "Small",
    breed: "Rescue Dog",
    location: "Banjara Hills, Hyderabad",
    description: "Snowball is a young puppy with the sweetest disposition. She's still learning and would thrive in a patient, loving home.",
    medicalNotes: "Vaccinated, spayed, needs final booster shots",
    status: "Available",
    images: ["/lovable-uploads/9e1f14ae-37a8-4a2f-8f6f-19f3d2d3404f.png"],
    rescueDate: "2024-02-20"
  },
  {
    id: 4,
    name: "Buddy",
    age: "4 years",
    gender: "Male",
    size: "Medium",
    breed: "Rescue Dog",
    location: "NH44 Highway, Telangana",
    description: "Buddy is a resilient survivor with a heart full of love. Despite his tough past, he's gentle and ready for a second chance.",
    medicalNotes: "Fully vaccinated, neutered, mild skin condition treated",
    status: "Available",
    images: ["/lovable-uploads/52ecdd5e-8e89-496d-ab8e-86e61f740ca3.png"],
    rescueDate: "2024-01-28"
  },
  {
    id: 5,
    name: "Rusty",
    age: "5 years",
    gender: "Male",
    size: "Medium",
    breed: "Rescue Dog",
    location: "Rangareddy District, Telangana",
    description: "Rusty is a loyal and protective dog who bonds deeply with his family. He's great with children and has a calm, steady temperament.",
    medicalNotes: "Fully vaccinated, neutered, microchipped",
    status: "Available",
    images: ["/lovable-uploads/9866fe24-4a3e-4b13-8fbe-fccdf7ab3c6b.png"],
    rescueDate: "2024-02-10"
  },
  {
    id: 6,
    name: "Shadow",
    age: "1 year",
    gender: "Female",
    size: "Small",
    breed: "Rescue Dog",
    location: "Kukatpally Industrial Area, Hyderabad",
    description: "Shadow is a young dog with expressive eyes and a gentle soul. She's shy at first but warms up quickly to kind people.",
    medicalNotes: "Fully vaccinated, spayed, recently treated for minor injuries",
    status: "Available",
    images: ["/lovable-uploads/182e6ea2-df68-4d12-b8f4-034f67157bd0.png"],
    rescueDate: "2024-01-20"
  }
];

export default function AdoptableDogs() {
  const [dogs] = useState<Dog[]>(mockDogs);
  const [filteredDogs, setFilteredDogs] = useState<Dog[]>(mockDogs);
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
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
        dog.description.toLowerCase().includes(newFilters.search.toLowerCase())
      );
    }

    setFilteredDogs(filtered);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setFilters({ size: "", gender: "", status: "", search: "" });
      setFilteredDogs(dogs);
    }
  };

  const handleApplyToAdopt = (dog: Dog) => {
    setSelectedDog(dog);
    setShowApplicationForm(true);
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
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4" onKeyDown={handleKeyDown}>
              <Input
                placeholder="Search by name... (Press ESC to clear all)"
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                  }
                }}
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
                    onClick={() => handleApplyToAdopt(dog)}
                  >
                    <Heart className="h-4 w-4 mr-2" />
                    {dog.status === "Available" ? "Apply to Adopt" : dog.status}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setSelectedDog(dog);
                      setShowDetailsModal(true);
                    }}
                  >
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

        {/* Dog Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedDog && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selectedDog.name}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="aspect-video bg-muted relative overflow-hidden rounded-lg">
                    <img 
                      src={selectedDog.images[0]} 
                      alt={selectedDog.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className={`absolute top-3 right-3 ${getStatusColor(selectedDog.status)}`}>
                      {selectedDog.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium">{selectedDog.age}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Gender</p>
                      <p className="font-medium">{selectedDog.gender}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Size</p>
                      <p className="font-medium">{selectedDog.size}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Breed</p>
                      <p className="font-medium">{selectedDog.breed}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Rescue Location
                    </h3>
                    <p className="text-muted-foreground">{selectedDog.location}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Rescue Date
                    </h3>
                    <p className="text-muted-foreground">
                      {new Date(selectedDog.rescueDate).toLocaleDateString('en-IN', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">About {selectedDog.name}</h3>
                    <p className="text-muted-foreground">{selectedDog.description}</p>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Medical Information</h3>
                    <p className="text-muted-foreground">{selectedDog.medicalNotes}</p>
                  </div>

                  {selectedDog.status === "Available" && (
                    <Button 
                      className="w-full"
                      onClick={() => {
                        setShowDetailsModal(false);
                        handleApplyToAdopt(selectedDog);
                      }}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      Apply to Adopt {selectedDog.name}
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Adoption Application Form Modal */}
        {selectedDog && (
          <AdoptionApplicationForm 
            dog={selectedDog}
            isOpen={showApplicationForm}
            onClose={() => {
              setShowApplicationForm(false);
              setSelectedDog(null);
            }}
          />
        )}
      </main>
    </div>
  );
}