import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Camera, Phone } from "lucide-react";
import Navigation from "@/components/Navigation";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface ReportForm {
  dogDescription: string;
  dogSize: string;
  dogColor: string;
  location: string;
  condition: string;
  notes: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

export default function ReportStray() {
  const [photos, setPhotos] = useState<File[]>([]);
  const [location, setLocation] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  
  const form = useForm<ReportForm>({
    defaultValues: {
      dogDescription: "",
      dogSize: "",
      dogColor: "",
      location: "",
      condition: "",
      notes: "",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
    },
  });

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          form.setValue("location", `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          toast({
            title: "Location captured",
            description: "GPS coordinates have been added to your report.",
          });
        },
        (error) => {
          toast({
            title: "Location access denied",
            description: "Please enter the location manually.",
            variant: "destructive",
          });
        }
      );
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setPhotos(prev => [...prev, ...files].slice(0, 5));
  };

  const onSubmit = async (data: ReportForm) => {
    setIsSubmitting(true);
    
    try {
      const reportData = {
        reporter_id: user?.id || null,
        dog_description: data.dogDescription,
        dog_size: data.dogSize,
        dog_color: data.dogColor,
        location: data.location,
        condition: data.condition,
        notes: data.notes || null,
        contact_name: data.contactName,
        contact_phone: data.contactPhone,
        contact_email: data.contactEmail || null,
        photo_urls: [], // TODO: Handle photo uploads
      };

      const { error } = await supabase
        .from('stray_dog_reports')
        .insert([reportData]);

      if (error) {
        throw error;
      }

      toast({
        title: "Report submitted successfully!",
        description: "Thank you for helping a dog in need. We'll contact you soon.",
      });
      
      form.reset();
      setPhotos([]);
      setLocation("");
    } catch (error) {
      console.error('Error submitting report:', error);
      toast({
        title: "Error submitting report",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Report a Stray Dog
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Help us rescue a dog in need. Your report makes a difference.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Dog Description */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="dogSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dog Size</FormLabel>
                          <FormControl>
                            <select 
                              {...field}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <option value="">Select size</option>
                              <option value="small">Small (0-25 lbs)</option>
                              <option value="medium">Medium (25-60 lbs)</option>
                              <option value="large">Large (60+ lbs)</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dogColor"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Primary Color</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Brown, Black, Mixed" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="dogDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dog Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe the dog's appearance, breed (if known), and any distinguishing features"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Location */}
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location Found</FormLabel>
                        <div className="flex gap-2">
                          <FormControl>
                            <Input 
                              placeholder="Enter address or coordinates"
                              {...field}
                              value={location || field.value}
                            />
                          </FormControl>
                          <Button type="button" onClick={getLocation} variant="outline" size="icon">
                            <MapPin className="h-4 w-4" />
                          </Button>
                        </div>
                        <FormDescription>
                          Click the location icon to auto-capture GPS coordinates
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Condition */}
                  <FormField
                    control={form.control}
                    name="condition"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dog's Condition</FormLabel>
                        <FormControl>
                          <select 
                            {...field}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <option value="">Select condition</option>
                            <option value="healthy">Appears healthy</option>
                            <option value="injured">Visibly injured</option>
                            <option value="sick">Appears sick</option>
                            <option value="malnourished">Malnourished</option>
                            <option value="pregnant">Pregnant</option>
                            <option value="aggressive">Aggressive/fearful</option>
                          </select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Photos */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Photos (optional)</label>
                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                      <Camera className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-upload"
                      />
                      <label htmlFor="photo-upload" className="cursor-pointer">
                        <Button type="button" variant="outline" asChild>
                          <span>Upload Photos</span>
                        </Button>
                      </label>
                      <p className="text-sm text-muted-foreground mt-2">
                        Upload up to 5 photos to help us identify the dog
                      </p>
                      {photos.length > 0 && (
                        <p className="text-sm text-primary mt-2">
                          {photos.length} photo(s) uploaded
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Notes (optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any other important information about the dog or situation"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Contact Information */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Phone className="h-5 w-5" />
                      Your Contact Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="contactName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Full name" {...field} required />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="contactPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="Phone number" {...field} required />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="contactEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="email@example.com" type="email" {...field} />
                          </FormControl>
                          <FormDescription>
                            We'll use this to send you updates about the rescue
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Report"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}