import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, Heart, Users, MessageSquare } from "lucide-react";
import Navigation from "@/components/Navigation";
import VolunteerApplicationForm from "@/components/VolunteerApplicationForm";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  inquiryType: string;
}

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<ContactForm>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      inquiryType: "",
    },
  });

  const onSubmit = (data: ContactForm) => {
    toast({
      title: "Message sent successfully!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    form.reset();
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Emergency Rescue Hotline",
      content: "(555) 123-DOGS",
      description: "24/7 for urgent rescue situations",
      urgent: true
    },
    {
      icon: Mail,
      title: "General Inquiries",
      content: "info@home4dogs.org",
      description: "For adoption, volunteering, and general questions"
    },
    {
      icon: MapPin,
      title: "Visit Our Shelter",
      content: "123 Rescue Lane, Compassion City, CC 12345",
      description: "By appointment only"
    },
    {
      icon: Clock,
      title: "Adoption Hours",
      content: "Mon-Sat: 10AM-6PM, Sun: 12PM-4PM",
      description: "Walk-ins welcome during these hours"
    }
  ];

  const teamMembers = [
    {
      name: "B.Charan Tej Yadav",
      role: "Founder and Manager",
      description: "Leading our medical care and rescue operations",
      image: "/placeholder.svg"
    },
    {
      name: "Sampath Kumar",
      role: "Rescue Coordinator",
      description: "Coordinating emergency rescues and field operations",
      image: "/placeholder.svg"
    },
    {
      name: "Deekshith",
      role: "Adoption Specialist",
      description: "Helping dogs find their perfect forever families",
      image: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you want to adopt, report a stray, volunteer, or just learn more about our mission, 
            we'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-6 w-6" />
                Send Us a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} required />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input placeholder="your.email@example.com" type="email" {...field} required />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="inquiryType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Inquiry Type *</FormLabel>
                          <FormControl>
                            <select 
                              {...field}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              required
                            >
                              <option value="">Select inquiry type</option>
                              <option value="adoption">Dog Adoption</option>
                              <option value="rescue">Report a Stray</option>
                              <option value="volunteer">Volunteering</option>
                              <option value="donation">Donations</option>
                              <option value="foster">Foster Program</option>
                              <option value="general">General Question</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject *</FormLabel>
                        <FormControl>
                          <Input placeholder="Brief description of your inquiry" {...field} required />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please provide details about your inquiry..."
                            className="resize-none h-32"
                            {...field}
                            required
                          />
                        </FormControl>
                        <FormDescription>
                          Please include any relevant details to help us assist you better.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card 
                key={index} 
                className={`shadow-elegant border-0 bg-white/95 backdrop-blur-sm ${
                  info.urgent ? 'ring-2 ring-red-200 bg-red-50/80' : ''
                }`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 p-3 rounded-lg ${
                      info.urgent ? 'bg-red-100' : 'bg-primary/10'
                    }`}>
                      <info.icon className={`h-6 w-6 ${
                        info.urgent ? 'text-red-600' : 'text-primary'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{info.title}</h3>
                      <p className={`text-lg mb-1 ${
                        info.urgent ? 'text-red-600 font-medium' : 'text-foreground'
                      }`}>
                        {info.content}
                      </p>
                      <p className="text-sm text-muted-foreground">{info.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Social Media */}
            <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Follow Our Journey</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  {[
                    { name: "Facebook", url: "#" },
                    { name: "Instagram", url: "#" },
                    { name: "Twitter", url: "#" }
                  ].map((social) => (
                    <Button key={social.name} variant="outline" size="sm" asChild>
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        {social.name}
                      </a>
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  Stay updated with our latest rescues and success stories
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-12">
          <Card className="shadow-elegant border-0 bg-white/95 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-2 flex items-center justify-center gap-2">
                <Heart className="h-6 w-6 text-red-500" />
                About Home4Dogs
              </CardTitle>
              <CardDescription className="text-base max-w-3xl mx-auto">
                Our Mission: To rescue, rehabilitate, and rehome street and abandoned dogs, 
                giving them the second chance they deserve at a loving life.
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Founded in 2020, Home4Dogs began as a small group of passionate volunteers who couldn't ignore 
                  the plight of street dogs in our community. What started with rescuing a few dogs has grown 
                  into a comprehensive rescue operation that has saved over 500 dogs and found them loving homes.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  We believe every dog deserves a chance at happiness, regardless of their past. Our dedicated 
                  team works tirelessly to provide medical care, behavioral rehabilitation, and the love needed 
                  to transform scared, abandoned animals into confident, adoptable companions.
                </p>

                {/* Team */}
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Meet Our Team
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="text-center">
                      <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-3 overflow-hidden">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-medium">{member.name}</h4>
                      <p className="text-sm text-primary mb-1">{member.role}</p>
                      <p className="text-xs text-muted-foreground">{member.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Volunteer CTA */}
        <Card className="shadow-elegant border-0 bg-gradient-primary text-white text-center">
          <CardContent className="pt-8 pb-8">
            <h2 className="text-2xl font-bold mb-4">Want to Get Involved?</h2>
            <p className="text-lg mb-6 opacity-90">
              Join our volunteer team and help us make a difference in the lives of rescue dogs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <VolunteerApplicationForm />
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white/10">
                Foster Program
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}