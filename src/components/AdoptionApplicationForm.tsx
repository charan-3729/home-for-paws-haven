import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Heart, X } from "lucide-react";

interface Dog {
  id: number;
  name: string;
  age: string;
  gender: "Male" | "Female";
  size: "Small" | "Medium" | "Large";
  location: string;
  description: string;
  medicalNotes: string;
  status: "Available" | "Reserved" | "Adopted";
  images: string[];
  rescueDate: string;
}

interface AdoptionApplicationFormProps {
  dog: Dog;
  onClose: () => void;
  isOpen: boolean;
}

export default function AdoptionApplicationForm({ dog, onClose, isOpen }: AdoptionApplicationFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    applicantName: "",
    applicantEmail: "",
    applicantPhone: "",
    address: "",
    housingType: "",
    hasYard: false,
    hasPets: false,
    petExperience: "",
    reasonForAdoption: ""
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Check if user is authenticated
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        toast({
          title: "Authentication Required",
          description: "Please log in to submit an adoption application.",
          variant: "destructive"
        });
        return;
      }

      // Submit the application
      const { error } = await supabase
        .from('adoption_applications')
        .insert({
          user_id: user.id,
          dog_id: dog.id,
          dog_name: dog.name,
          applicant_name: formData.applicantName,
          applicant_email: formData.applicantEmail,
          applicant_phone: formData.applicantPhone,
          address: formData.address,
          housing_type: formData.housingType,
          has_yard: formData.hasYard,
          has_pets: formData.hasPets,
          pet_experience: formData.petExperience,
          reason_for_adoption: formData.reasonForAdoption
        });

      if (error) {
        throw error;
      }

      toast({
        title: "Application Submitted!",
        description: `Your adoption application for ${dog.name} has been submitted successfully. We'll be in touch soon!`
      });

      onClose();
    } catch (error: any) {
      toast({
        title: "Submission Failed",
        description: error.message || "There was an error submitting your application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Adopt {dog.name}
              </CardTitle>
              <CardDescription>
                Fill out this application to start the adoption process for {dog.name}
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.applicantName}
                    onChange={(e) => handleInputChange("applicantName", e.target.value)}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.applicantEmail}
                    onChange={(e) => handleInputChange("applicantEmail", e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    required
                    value={formData.applicantPhone}
                    onChange={(e) => handleInputChange("applicantPhone", e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter your full address"
                  />
                </div>
              </div>
            </div>

            {/* Housing Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Housing Information</h3>
              
              <div>
                <Label>Housing Type *</Label>
                <RadioGroup
                  value={formData.housingType}
                  onValueChange={(value) => handleInputChange("housingType", value)}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="house" id="house" />
                    <Label htmlFor="house">House</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="apartment" id="apartment" />
                    <Label htmlFor="apartment">Apartment</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="condo" id="condo" />
                    <Label htmlFor="condo">Condo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Other</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasYard"
                  checked={formData.hasYard}
                  onCheckedChange={(checked) => handleInputChange("hasYard", checked as boolean)}
                />
                <Label htmlFor="hasYard">I have a yard or outdoor space</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasPets"
                  checked={formData.hasPets}
                  onCheckedChange={(checked) => handleInputChange("hasPets", checked as boolean)}
                />
                <Label htmlFor="hasPets">I currently have other pets</Label>
              </div>
            </div>

            {/* Experience and Motivation */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Experience & Motivation</h3>
              
              <div>
                <Label htmlFor="experience">Previous Pet Experience</Label>
                <Textarea
                  id="experience"
                  value={formData.petExperience}
                  onChange={(e) => handleInputChange("petExperience", e.target.value)}
                  placeholder="Tell us about your experience with pets (optional)"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="reason">Why do you want to adopt {dog.name}? *</Label>
                <Textarea
                  id="reason"
                  required
                  value={formData.reasonForAdoption}
                  onChange={(e) => handleInputChange("reasonForAdoption", e.target.value)}
                  placeholder="Tell us why you'd like to adopt this dog and what you can offer them"
                  rows={4}
                />
              </div>
            </div>

            {/* Dog Information Summary */}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">You're applying to adopt:</h4>
              <div className="flex gap-4">
                <img 
                  src={dog.images[0]} 
                  alt={dog.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <p className="font-medium">{dog.name}</p>
                  <p className="text-sm text-muted-foreground">{dog.age} • {dog.gender} • {dog.size}</p>
                  <p className="text-sm text-muted-foreground">Rescued from {dog.location}</p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}